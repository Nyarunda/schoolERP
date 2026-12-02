// Copyright (c) 2026, School ERP and contributors

const school_has = (m) => ((frappe.boot.school_erp || {}).modules || []).includes(m);

frappe.ui.form.on("Student", {
	setup(frm) {
		frm.set_query("stream", () => ({ filters: { is_active: 1 } }));
		frm.set_query("transport_route", () => ({ filters: { is_active: 1 } }));
		frm.set_query("activity", "activities", () => ({ filters: { is_active: 1 } }));
	},

	refresh(frm) {
		frm.toggle_display("sb_services", school_has("transport") || school_has("lunch"));
		frm.toggle_display(["transport_route", "pickup_point"], school_has("transport"));
		frm.toggle_display("takes_lunch", school_has("lunch"));
		frm.toggle_display("sb_activities", school_has("activities"));
		frm.toggle_display("sb_fees", school_has("fees"));

		if (!frm.is_new() && ["Active", "Suspended"].includes(frm.doc.status)) {
			frm.add_custom_button(__("Transfer Out"), () => frappe.prompt([
				{ fieldname: "transferred_to", label: __("Transferred to (school)"), fieldtype: "Data", reqd: 1 },
				{ fieldname: "leaving_date", label: __("Date left"), fieldtype: "Date", default: frappe.datetime.get_today(), reqd: 1 },
				{ fieldname: "leaving_reason", label: __("Reason / notes"), fieldtype: "Small Text" },
			], (v) => frm.set_value({ status: "Transferred", ...v }).then(() => frm.save()), __("Transfer {0} to another school", [frm.doc.first_name]), __("Transfer")), __("Status"));
		}
		if (!frm.is_new() && ["Active", "Suspended"].includes(frm.doc.status) && frm.perm[0] && frm.perm[0].write) {
			frm.add_custom_button(__("Graduate"), () => school_erp.graduate_dialog([frm.doc.name], frm.doc.first_name, () => frm.reload_doc()),
				__("Status"));
			frm.add_custom_button(__("Move Class"), () => school_erp.move_class_dialog([frm.doc.name], frm.doc, () => frm.reload_doc()),
				__("Status"));
		}
		if (!frm.is_new() && ["Transferred", "Left", "Graduated"].includes(frm.doc.status)) {
			frm.add_custom_button(__("Re-admit"), () => frm.set_value("status", "Active").then(() => frm.save()), __("Status"));
		}

		if (frm.is_new() || !school_has("fees")) return;

		frappe.call("school_erp.api.statement.get_balance", { student: frm.doc.name }).then((r) => {
			const bal = r.message || 0;
			const color = bal > 0 ? "red" : "green";
			const label = bal > 0 ? __("Balance due") : bal < 0 ? __("Credit") : __("Fully paid");
			frm.dashboard.add_indicator(`${label}: ${format_currency(Math.abs(bal))}`, color);
		});

		frm.add_custom_button(__("Record Payment"), () => {
			frappe.new_doc("Fee Payment", { student: frm.doc.name, payer_name: frm.doc.primary_guardian, payer_phone: frm.doc.primary_phone });
		}, __("Fees"));

		frm.add_custom_button(__("Fee Statement (PDF)"), () => statement_dialog(frm), __("Fees"));
		if (["School Admin", "System Manager", "Bursar", "Head Teacher"].some((r) => frappe.user.has_role(r))) {
			frm.add_custom_button(__("Verified Statement (QR)"), () => verified_statement_dialog(frm), __("Fees"));
		}

		frm.add_custom_button(__("Bill for a Term"), () => {
			frappe.prompt(
				[
					{ fieldname: "school_term", label: __("Term"), fieldtype: "Link", options: "School Term", reqd: 1 },
					{ fieldname: "due_date", label: __("Due Date"), fieldtype: "Date" },
				],
				(v) => {
					frappe.call({
						method: "school_erp.api.billing.bill_single_student",
						args: { student: frm.doc.name, ...v },
						freeze: true,
					}).then((r) => {
						frappe.show_alert({ message: __("Invoice {0} created", [r.message]), indicator: "green" });
						frm.reload_doc();
					});
				},
				__("Bill {0}", [frm.doc.student_name]),
			);
		}, __("Fees"));

		frm.add_custom_button(__("Invoices"), () => frappe.set_route("List", "Sales Invoice", { student: frm.doc.name }), __("Fees"));
		frm.add_custom_button(__("Payments"), () => frappe.set_route("List", "Fee Payment", { student: frm.doc.name }), __("Fees"));

		if (school_has("messaging")) {
			frm.add_custom_button(__("Send Statement to Parents"), () => {
				frappe.prompt(
					{ fieldname: "channel", label: __("Send by"), fieldtype: "Select", options: "SMS and Email\nSMS\nEmail", default: "SMS and Email" },
					(v) => frappe.call({
						method: "school_erp.api.messaging.send_statement",
						args: { student: frm.doc.name, channel: v.channel },
						freeze: true,
						freeze_message: __("Sending..."),
					}).then((r) => frappe.msgprint(__("Sent {0} SMS and {1} email(s)", [r.message.sms, r.message.email]))),
					__("Send statement"),
				);
			}, __("Fees"));
		}
	},
});

// A statement with a QR code that anyone can check against the school's archived copy
function verified_statement_dialog(frm) {
	frappe.prompt(
		[
			{ fieldname: "from_date", label: __("From"), fieldtype: "Date", description: __("Blank = start of the school year") },
			{ fieldname: "to_date", label: __("To"), fieldtype: "Date", default: frappe.datetime.get_today() },
		],
		(v) =>
			frappe.call({
				method: "school_erp.api.document_verification.issue_statement",
				args: { student: frm.doc.name, from_date: v.from_date, to_date: v.to_date },
				freeze: true,
				freeze_message: __("Creating PDF..."),
			}).then(({ message }) => school_erp.show_verified_document(message)),
		__("Verified Fee Statement"),
		__("Issue"),
	);
}

function statement_dialog(frm) {
	frappe.prompt(
		[
			{ fieldname: "from_date", label: __("From"), fieldtype: "Date", description: __("Blank = start of the school year") },
			{ fieldname: "to_date", label: __("To"), fieldtype: "Date", default: frappe.datetime.get_today() },
		],
		(v) => {
			const params = new URLSearchParams({ student: frm.doc.name, to_date: v.to_date || "" });
			if (v.from_date) params.set("from_date", v.from_date);
			window.open(`/api/method/school_erp.api.statement.download_statement?${params}`);
		},
		__("Fee Statement"),
		__("Download"),
	);
}

frappe.ui.form.on("Student", {
	refresh(frm) {
		const mods = (frappe.boot.school_erp || {}).modules || [];
		if (frm.is_new() || !mods.includes("portal")) return;
		frm.add_custom_button(__("Give Parents Portal Access"), () =>
			frappe.call({ method: "school_erp.api.portal.give_portal_access", args: { student: frm.doc.name }, freeze: true })
				.then(({ message: m }) => {
					const pw = (m.passwords || []).map((p) => `<li>${frappe.utils.escape_html(p.guardian)}: ${frappe.utils.escape_html(p.login)} / <b>${frappe.utils.escape_html(p.password)}</b></li>`).join("");
					frappe.msgprint({
						title: __("Parent portal"),
						message: __("{0} new login(s), {1} linked.", [m.new_logins, m.linked]) +
							(pw ? `<p>${__("New passwords (also sent by SMS):")}</p><ul>${pw}</ul>` : "") +
							(m.without_contact ? `<p>${__("{0} guardian(s) have no phone or email.", [m.without_contact])}</p>` : "") +
							(m.staff_accounts ? `<p>${__("{0} guardian(s) share a phone or email with a staff account, so no parent login was made for them. Give the guardian their own phone or email.", [m.staff_accounts])}</p>` : ""),
					});
					frm.reload_doc();
				}), __("Fees"));
		const withLogin = (frm.doc.guardians || []).filter((g) => g.user);
		if (withLogin.length) {
			frm.add_custom_button(__("Send Parent a New Password"), () => {
				const d = new frappe.ui.Dialog({
					title: __("Send a new portal password"),
					fields: [
						{ fieldname: "guardian", fieldtype: "Select", label: __("Guardian"), reqd: 1,
						  options: withLogin.map((g) => ({ value: g.name, label: `${g.guardian_name} (${g.mobile_no || g.user})` })),
						  default: withLogin[0].name },
						{ fieldtype: "HTML", options: `<p class="text-muted small">${__("They get a new password by SMS and must choose their own when they sign in. Their old password stops working.")}</p>` },
					],
					primary_action_label: __("Send"),
					primary_action: ({ guardian }) => {
						d.hide();
						frappe.call({ method: "school_erp.api.portal.send_new_password", args: { student: frm.doc.name, guardian }, freeze: true })
							.then(({ message: m }) => frappe.msgprint({
								title: __("New password"),
								message: `${frappe.utils.escape_html(m.login)} / <b>${frappe.utils.escape_html(m.password)}</b>` +
									`<p>${m.sms ? __("Sent by SMS.") : __("No SMS was sent: give it to the parent yourself.")}</p>`,
							}));
					},
				});
				d.show();
			}, __("Fees"));
		}
	},
});


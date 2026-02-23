sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/resource/ResourceModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, ResourceModel, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("com.nandini.project1.project1.controller.Main", {

        /* LANGUAGE SWITCH LOGIC */

        onEnglish: function () {
            this._changeLanguage("en");
        },

        onTelugu: function () {
            this._changeLanguage("te");
        },

        onHindi: function () {
            this._changeLanguage("hi");
        },

        onTamil: function () {
            this._changeLanguage("ta");
        },

        _changeLanguage: function (sLang) {
            var oI18nModel = new ResourceModel({
                bundleName: "com.nandini.project1.project1.i18n.i18n",
                bundleLocale: sLang
            });
            this.getView().setModel(oI18nModel, "i18n");
        },

        /* SUBMIT BUTTON LOGIC   */

        onSubmit: function () {
            var oView = this.getView();

            var sName    = oView.byId("inpStudentName").getValue();
            var sId      = oView.byId("inpStudentId").getValue();
            var sEmail   = oView.byId("inpEmail").getValue();
            var sMobile  = oView.byId("inpMobile").getValue();
            var sCourse  = oView.byId("inpCourse").getValue();
            var sAddress = oView.byId("txtAddress").getValue();

            /* EMPTY FIELD VALIDATION */
            if (!sName || !sId || !sEmail || !sMobile || !sCourse || !sAddress) {
                MessageBox.error(
                    "Please check the data.\nAll fields are required."
                );
                return;
            }

            /* EMAIL VALIDATION */
            if (!/^\S+@\S+\.\S+$/.test(sEmail)) {
                MessageBox.error("Please enter a valid email address.");
                return;
            }

            /* MOBILE NUMBER VALIDATION */
            if (!/^\d{10}$/.test(sMobile)) {
                MessageBox.error("Please enter a valid 10-digit mobile number.");
                return;
            }

            /* CONFIRMATION POPUP */
            MessageBox.confirm(
                "Do you want to submit the student details?",
                {
                    title: "Confirm Submission",
                    actions: [MessageBox.Action.OK, MessageBox.Action.CANCEL],
                    emphasizedAction: MessageBox.Action.OK,

                    onClose: function (oAction) {
                        if (oAction === MessageBox.Action.OK) {

                            /* SUCCESS MESSAGE */
                            MessageToast.show(
                                "Student details saved successfully!"
                            );

                            /* EMAIL TRIGGER (MAILTO) – ADDED */

                            var sSubject = "Registration Successful";
                            var sBody =
                                "Dear " + sName + ",\n\n" +
                                "Your data has been saved successfully.\n\n" +
                                "Student ID: " + sId + "\n" +
                                "Course: " + sCourse + "\n" +
                                "Mobile: " + sMobile + "\n\n" +
                                "Thank you.";

                            var sMailUrl =
                                "mailto:" + encodeURIComponent(sEmail) +
                                "?subject=" + encodeURIComponent(sSubject) +
                                "&body=" + encodeURIComponent(sBody);

                            window.location.href = sMailUrl;

                            /* CLEAR FORM */
                            oView.byId("sfStudentRegistration")
                                .getContent()
                                .forEach(function (oControl) {
                                    if (oControl.setValue) {
                                        oControl.setValue("");
                                    }
                                });
                        }
                    }
                }
            );
        }
    });
});

class AdminPage {
  verifyAdminPageLoaded() {
    cy.url().should("include", "/admin/viewSystemUsers");
    cy.get(".oxd-topbar-header-breadcrumb").should("contain.text", "Admin");
    cy.get(".oxd-table-filter").should("be.visible");
  }

  clickAddButton() {
    cy.get("button").contains("Add").click();
    cy.url().should("include", "/admin/saveSystemUser");
    cy.get(".orangehrm-main-title").should("contain.text", "Add User");
  }

  selectUserRole(role) {
    cy.contains(".oxd-input-group", "User Role")
      .find(".oxd-select-text")
      .click();
    cy.get(".oxd-select-dropdown").contains(role).click();
    cy.contains(".oxd-input-group", "User Role")
      .find(".oxd-select-text")
      .should("contain.text", role);
  }

  selectEmployeeName(keyword) {
    cy.contains(".oxd-input-group", "Employee Name")
      .find("input")
      .type(keyword);

    cy.get(".oxd-autocomplete-dropdown", { timeout: 10000 })
      .should("be.visible")
      .and("not.contain.text", "Searching....");

    cy.get(".oxd-autocomplete-dropdown .oxd-autocomplete-option")
      .first()
      .click();
  }

  selectStatus(status) {
    cy.contains(".oxd-input-group", "Status")
      .find(".oxd-select-text")
      .click();
    cy.get(".oxd-select-dropdown").contains(status).click();
    cy.contains(".oxd-input-group", "Status")
      .find(".oxd-select-text")
      .should("contain.text", status);
  }

  fillUsername(username) {
    cy.contains(".oxd-input-group", "Username")
      .find("input")
      .type(username)
      .should("have.value", username);
  }

  fillPasswordAndConfirm(password) {
    cy.contains(".oxd-input-group", "Password")
      .find("input")
      .type(password)
      .should("have.value", password);

    cy.contains(".oxd-input-group", "Confirm Password")
      .find("input")
      .type(password)
      .should("have.value", password);
  }

  clickSave() {
    cy.get(".oxd-input-field-error-message").should("not.exist");
    cy.get('button[type="submit"]').contains("Save").click();
  }

  searchUserByUsername(username) {
    cy.url({ timeout: 15000 }).should("include", "/admin/viewSystemUsers");
    cy.contains(".oxd-input-group", "Username")
      .find("input")
      .clear()
      .type(username);
    cy.get('button[type="submit"]').contains("Search").click();
  }

  verifyUserInTable(username, role, status) {
    cy.get(".oxd-table-body .oxd-table-row", { timeout: 10000 })
      .should("have.length.at.least", 1)
      .first()
      .within(() => {
        cy.contains(username).should("be.visible");
        cy.contains(role).should("be.visible");
        cy.contains(status).should("be.visible");
      });
  }
}

export default new AdminPage();
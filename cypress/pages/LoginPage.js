class LoginPage {
  visit() {
    cy.visit("/web/index.php/auth/login");
  }

  fillUsername(username) {
    cy.get('input[name="username"]')
      .should("be.visible")
      .type(username)
      .should("have.value", username);
  }

  fillPassword(password) {
    cy.get('input[name="password"]')
      .should("be.visible")
      .type(password)
      .should("have.value", password);
  }

  clickLogin() {
    cy.get('button[type="submit"]').should("be.enabled").click();
  }

  login(username, password) {
    this.fillUsername(username);
    this.fillPassword(password);
    this.clickLogin();
  }
}

export default new LoginPage();
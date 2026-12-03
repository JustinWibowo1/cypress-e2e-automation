class DashboardPage {
  verifyDashboardLoaded() {
    cy.url().should("include", "/dashboard");
    cy.get(".oxd-topbar-header-breadcrumb").should("contain.text", "Dashboard");
    cy.get(".orangehrm-dashboard-widget").should("have.length.greaterThan", 0);
  }

  navigateToAdmin() {
    cy.get(".oxd-main-menu-item").contains("Admin").click();
  }
}

export default new DashboardPage();
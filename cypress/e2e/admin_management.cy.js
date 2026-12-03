import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";
import AdminPage from "../pages/AdminPage";

describe("Assignment Week 8 - OrangeHRM E2E Admin Management", () => {
  const newAdminUsername = `qa_admin_${Date.now()}`;
  const newAdminPassword = "Password123!";
  const userRole = "Admin";
  const userStatus = "Enabled";

  it("Login, Validasi Dashboard, Akses Menu Admin, dan Menambahkan Admin User Baru", () => {
    // 1. Login
    LoginPage.visit();
    LoginPage.login("Admin", "admin123");

    // Verifikasi redirect ke Dashboard & Screenshot
    DashboardPage.verifyDashboardLoaded();
    cy.screenshot("01-dashboard-page");

    // 2. Akses Menu Admin & Screenshot
    DashboardPage.navigateToAdmin();
    AdminPage.verifyAdminPageLoaded();
    cy.screenshot("02-admin-page");

    // 3. Add Admin User
    AdminPage.clickAddButton();
    cy.screenshot("03-add-user-page");

    // Isi form & validasi setiap fieldnya
    AdminPage.selectUserRole(userRole);
    AdminPage.selectEmployeeName("a");
    AdminPage.selectStatus(userStatus);
    AdminPage.fillUsername(newAdminUsername);
    AdminPage.fillPasswordAndConfirm(newAdminPassword);
    cy.screenshot("04-add-user-form-filled");

    // Klik Save & verifikasi redirect kembali ke halaman daftar Admin
    AdminPage.clickSave();
    cy.url({ timeout: 15000 }).should("include", "/admin/viewSystemUsers");

    // 4. Verifikasi user baru muncul di table (filter/search) & Screenshot hasil
    AdminPage.searchUserByUsername(newAdminUsername);
    AdminPage.verifyUserInTable(newAdminUsername, userRole, userStatus);
    cy.screenshot("05-admin-user-created-result");
  });
});
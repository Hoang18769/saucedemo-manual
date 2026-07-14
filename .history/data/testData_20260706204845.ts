export const loginData = {
  url: {
    loginPage: 'https://www.saucedemo.com/',
    inventoryPage: 'https://www.saucedemo.com/inventory.html'
  },
  users: {
    standard: 'standard_user',
    lockedOut: 'locked_out_user',
    problem: 'problem_user',
    performanceGlitch: 'performance_glitch_user',
    error: 'error_user',
    visual: 'visual_user',
    invalidPassword: 'secret_sauce1',
    caseSensitiveUsername: 'Standard_user',
    caseSensitivePassword: 'Secret_sauce',
    xssUsername: '<script>alert(1)</script>',
    whitespaceUsername: 'standard _user ',
    validPassword: 'secret_sauce'
  },
  errors: {
    lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
    wrongCredentials: 'Epic sadface: Username and password do not match any user in this service',
    usernameRequired: 'Epic sadface: Username is required',
    passwordRequired: 'Epic sadface: Password is required',
    multipleFailedAttempts: 'Epic sadface: Sorry, your account has been locked due to multiple failed login attempts. Please try again later.',
    unauthorizedAccess: 'Epic sadface: You can only access \'/inventory.html\' when you are logged in.'
  }
};

export const cartData = {
  // Nơi chứa dữ liệu cho chức năng Cart sau này
  testItem: 'Sauce Labs Backpack'
};

export const homepageData = {
  // Nơi chứa dữ liệu cho chức năng Homepage sau này
  title: 'Products'
};
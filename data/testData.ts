export const loginData = {
  url: {
    loginPage: 'https://www.saucedemo.com/',
    inventoryPage: 'https://www.saucedemo.com/inventory.html'
  },
  users: {
    // Valid profiles
    standard: 'standard_user',
    lockedOut: 'locked_out_user',
    problem: 'problem_user',
    performanceGlitch: 'performance_glitch_user',
    error: 'error_user',
    visual: 'visual_user',
    validPassword: 'secret_sauce',

    // Invalid & Edge cases
    invalidPassword: 'secret_sauce1',
    caseSensitiveUsername: 'Standard_user',
    caseSensitivePassword: 'Secret_sauce',
    whitespaceInternal: 'standard _user',
    whitespaceSurrounding: '  standard_user  ',
    specialChars: 'user!@#$',
    xssInjection: '<script>alert(1)</script>',
    sqlInjection: "' OR '1'='1",
    longInput: 'a'.repeat(255)
  },
  placeholders: {
    username: 'Username',
    password: 'Password'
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

export const homepageData = {
  url: 'https://www.saucedemo.com/inventory.html',
  aboutUrl: 'https://saucelabs.com/',
  expectedProductCount: 6,
  sortOptions: {
    az: 'az',
    za: 'za',
    lohi: 'lohi',
    hilo: 'hilo'
  },
  products: {
    backpack: 'Sauce Labs Backpack',
    bikeLight: 'Sauce Labs Bike Light',
    boltTShirt: 'Sauce Labs Bolt T-Shirt',
    fleeceJacket: 'Sauce Labs Fleece Jacket',
    onesie: 'Sauce Labs Onesie',
    redTShirt: 'Test.allTheThings() T-Shirt (Red)'
  },
  socialLinks: {
    twitter: 'https://twitter.com/saucelabs',
    facebook: 'https://www.facebook.com/saucelabs',
    linkedin: 'https://www.linkedin.com/company/sauce-labs/'
  },
  copyrightText: '© 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy'
};
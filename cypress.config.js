module.exports = {
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    env: {
      login:"adelina.pospelova@gmail.com",
      password:"123456789"
    },
    viewportWidth: 1920,
    viewportHeight: 1080,

    baseUrl: 'https://staya.dog/login'

  },
};

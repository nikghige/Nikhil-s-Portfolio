var app = angular.module("portfolioApp", ["ngRoute"]);

app.config(function($routeProvider, $locationProvider) {
  $routeProvider
    .when("/", {
      templateUrl: "views/home.html",
      controller: "HomeCtrl"
    })
    .when("/projects", {
      templateUrl: "views/projects.html",
      controller: "ProjectsCtrl"
    })
    .when("/certificates", {
      templateUrl: "views/certificates.html",
      controller: "CertificatesCtrl"
    })
    .when("/contact", {
      templateUrl: "views/contact.html",
      controller: "ContactCtrl"
    })
    .otherwise({
      redirectTo: "/"
    });

  // optional: keep hashbang routing stable
  $locationProvider.hashPrefix('!');
});
when("/contact", {
  templateUrl: "views/contact.html",
  controller: "ContactCtrl"
})

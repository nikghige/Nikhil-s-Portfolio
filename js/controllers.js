app.controller("HomeCtrl", function($scope) {
  $scope.name = "Nikhil Ghige";
  $scope.intro = "A passionate web developer skilled in HTML, CSS, JavaScript, and AngularJS. I love building modern, responsive, and creative web experiences.";
});


app.controller("ProjectsCtrl", function($scope) {
  $scope.projects = [
    { 
      title: "Portfolio Website", 
      desc: "A personal portfolio built using AngularJS, HTML, and CSS.", 
      link: "https://github.com/nikghige/Nikhil-s-Portfolio.git" 
    },
    { 
      title: "Clinic Management System", 
      desc: "A system to manage patient and doctor records efficiently.", 
      link: "https://github.com/aniketgunavare/clinic-management-system"
    },
    { 
      title: "Airline Reservation System", 
      desc: "A web app for flight booking and management.", 
      link: "https://github.com/aniketgunavare/airline-reservation"
    }
  ];
});


app.controller("CertificatesCtrl", function($scope) {
  $scope.certificates = [
   
    {
      title: "Software Engineering: Software Design and Project Management",
      desc: "Coursera — The Hong Kong University of Science and Technology (Aug 17, 2025).",
      link: "certs/Coursera JM391YT2DD72[1].pdf"
    },
    {
      title: "Red Hat Application Development I: Programming in Java EE (AD183)",
      desc: "Red Hat Certificate of Attendance — Course on Java EE, June 2025.",
      link: "certs/CourseAttendance20250812-31-9pxu2u.pdf"
    },
    {
      title: "Software Engineering Specialization (Coursera)",
      desc: "Specialization of 3 Courses: UML Modeling, Implementation & Testing, and Software Design. (Aug 2025)",
      link: "certs/Coursera 7MBQAC4CDP57.pdf"
    },
    {
      
      title: "Blockchain Specialization (Coursera)",
      desc: "Specialization of 4 Courses: Blockchain Basics, Smart Contracts, Decentralized Applications (Dapps), and Blockchain Platforms. (June 16 2025)",
      link: "certs/Coursera 081LTEV651PD.pdf"
    },
    {
      title: "Introduction to OpenShift Applications (DO101)",
      desc: "Certificate of Attendance — Red Hat Training (Jan 20, 2025).",
      link: "certs/Certificate of Attendance (DO101-4.6).pdf"
    }
  ];
});



app.controller("ContactCtrl", function($scope, $window) {
  $scope.form = {};
  $scope.sendMessage = function() {
    var name = $scope.form.name || '';
    var email = $scope.form.email || '';
    var message = $scope.form.message || '';
    var subject = encodeURIComponent("Message for Nikhil Ghige from " + name);
    var body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);
    // opens user's default mail client
    $window.location.href = "mailto:nikhilghige@example.com?subject=" + subject + "&body=" + body;
  };
});

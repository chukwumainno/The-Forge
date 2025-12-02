  <script>
      const form = document.getElementById("signupForm");

      form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const matric = document.getElementById("matric").value;

        alert(
          "Signup Successful!\n\nName: " +
            name +
            "\nEmail: " +
            email +
            "\nMatric Number: " +
            matric
        );

        form.reset();
      });
    </script>
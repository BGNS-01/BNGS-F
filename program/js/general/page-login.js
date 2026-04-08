switch (user) {
    default:
        axios.get(`${url}/Register/GetUser/${localStorage.getItem('User')}`, {
        })
            .then(function (res) {
                if (res.status == 200) {
                    redirection(res.data, localStorage.getItem('User'))
                }
            })
        break;
    case user = null:
        var times = 0;

        function save() {
            var Usuario = document.getElementById('usuario').value;

            if (document.getElementById("message").style.color == "red") {
                swal({
                    title: `Las contraseñas son diferentes`,
                    icon: "error"
                })
            } else {
                axios.get(`${url}/Login/GetUser/${Usuario}`, {
                    responseType: 'json'
                })
                    .then(function (res) {
                        if (res.status == 200) {
                            axios.put(`${url}/Login/PutNewPassword/${res.data.id}`, {
                                RegisterID: res.data.registerID,
                                ID: res.data.id,
                                User: Usuario,
                                Password: document.getElementById('password').value
                            }).then(function (response) {
                                axios.get(`${url}/Register/GetUser/${Usuario}`, {
                                })
                                    .then(function (res) {
                                        if (res.status == 200) {
                                            redirection(res.data, Usuario)
                                        }
                                    })
                            })
                        }
                    })
            }
        }

        function login() {
            var Usuario = document.getElementById('usuario').value;
            var Clave = document.getElementById('clave').value;

            /* Request */
            axios.get(`${url}/Login/GetLogin/${Usuario}/${Clave}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    switch (Clave) {
                        case "Prueba01":
                            $("#myModal").modal();
                            break;
                        default:
                            axios.get(`${url}/Register/GetUser/${Usuario}`, {
                            })
                                .then(function (res) {
                                    if (res.status == 200) {
                                        redirection(res.data, Usuario)
                                    }
                                })

                            break;
                    }
                })

                .catch(function (error) {
                    if (error.response) {
                        times++;
                        confirmUser()
                    }
                });
        }

        function confirmUser() {
            if (times >= 3) {

                swal({
                    title: `Espere`,
                    icon: "warning",
                    buttons: false
                })
                axios.get(`${url}/Safe/Get/${document.getElementById("usuario").value}`, {
                    responseType: 'json'
                })
                    .then(function (res) {
                        swal({
                            title: `El Usuario o Contraseña son incorrectos`,
                            icon: "error"
                        })
                    })
            }
            else {
                swal({
                    title: `El Usuario o Contraseña son incorrectos`,
                    icon: "error"
                })
            }

        }

        function forgotpassword() {
            if (document.getElementById("usuario").value == "") {
                swal({
                    title: `Ingrese el usuario`,
                    icon: "warning",
                })
            } else {
                swal({
                    title: `Comuniquese con Mesa de Ayuda`,
                    text: `Información registrada`,
                    icon: "warning"
                })
                axios.get(`${url}/Safe/Get/${document.getElementById("usuario").value}`, {
                    responseType: 'json'
                })
                    .then(function (res) {
                        swal({
                            title: `Comuniquese con Mesa de Ayuda`,
                            text: `Información registrada`,
                            icon: "warning"
                        })
                    })

            }
        }

        function confirm() {
            var password = document.getElementById("password").value;
            var newpassword = document.getElementById("newpassword").value;

            if (newpassword != password) {
                document.getElementById("message").style.color = "red";
                document.getElementById("message").innerHTML = "Las contraseñas son diferentes";
            } else {
                document.getElementById("message").style.color = "white";
                document.getElementById("message").innerHTML = "";
            }

        }

        function redirection(data, Usuario) {
            switch (data, true) {
            
                //Tecnica 
                case data.includes('DT') || data.includes('C') :
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/DT/CreateReport.html");
                    break;


                default:
                    swal({
                        title: "ESTE SISTEMA NO LE CORRESPONDE",
                        text: "Comuniquese con el Administrador",
                        icon: "error",
                        buttons: {
                            Ok: true

                        },
                    })
                        .then((value) => {
                            switch (value) {
                                case "Ok":
                                    localStorage.clear();
                                    window.location.replace('/index.html')
                                    break;
                                default:
                                    localStorage.clear();
                                    window.location.replace('/index.html')
                                    break;
                            }

                        });
                    break;
            }
        }

        $(".toggle-password").click(function () {

            $(this).toggleClass("fa-eye fa-eye-slash");
            var input = $($(this).attr("toggle"));
            if (input.attr("type") == "password") {
                input.attr("type", "text");
            } else {
                input.attr("type", "password");
            }
        });

        document.getElementById('clave').addEventListener("keyup", function (event) {
            if (event.keyCode === 13) {
                event.preventDefault();
                login()
            }
        });

        document.getElementById("clave").addEventListener("keyup", function (event) {
            // Number 13 is the "Enter" key on the keyboard
            if (event.keyCode === 13) {
                // Cancel the default action, if needed
                event.preventDefault();
                // Trigger the button element with a click
                login()
            }
        });

        document.getElementById("password").addEventListener("keyup", function (event) {
            // Number 13 is the "Enter" key on the keyboard
            if (event.keyCode === 13) {
                // Cancel the default action, if needed
                event.preventDefault();
                // Trigger the button element with a click
                save()
            }
        });

        document.getElementById("usuario").addEventListener("keyup", function (event) {
            // Number 13 is the "Enter" key on the keyboard
            if (event.keyCode === 13) {
                // Cancel the default action, if needed
                event.preventDefault();
                // Trigger the button element with a click
                save()
            }
        });
        break;
}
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
                case data == 'I':
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/T/UserCreation.html");
                    break;

                case data == 'WW':
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/INCHARGE/Assistance.html");
                    break;

                case data == '0,':
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/FORM/List.html");
                    break;

                case data == 'C':
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/T/index.html");
                    break;

                case data == 'A':
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/RRHH/Assistance.html");
                    break;

                case data == '6V':
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/VIATIC/CONTABILIDAD/CambioEstado.html");
                    break;

                case data == 'EV':
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/EV/Events.html");
                    break;

                case data == 'SC':
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/CC/Entry/Received.html");
                    break;

                case data == '/NO':
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/VIATIC/NOMINA/List.html");
                    break;

                case data == '~CO':
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/VIATIC/CONTABILIDAD/Register.html");
                    break;

                case data == '.SVGE':
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/VIATIC/List.html");
                    break;

                case data == '+U':
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/CA/List.html");
                    break;

                case data == '()Us':
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/IV/List.html");
                    break;

                case data == '-Arrendamiento':
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/CEA/SDG/index.html");
                    break;

                // Formulario
                case data.includes('0'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/FORM/List.html");
                    break;

                // Mayordomia
                case data.includes('%'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/MY/List.html");
                    break;

                // Recuperación V2
                case data.includes('?'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/R/SIS/List.html");
                    break;


                //Viatico
                case data.includes('+'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/CA/List.html");
                    break;
                case data.includes('/'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/VIATIC/NOMINA/List.html");
                    break;
                case data.includes('~'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/VIATIC/CONTABILIDAD/Register.html");
                    break;
                case data.includes('6'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/VIATIC/CONTABILIDAD/CambioEstado.html");
                    break;
                case data.includes('.'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/VIATIC/List.html");
                    break;

                // Recursos Humanos

                case data.includes('#RT'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/RRHH/CertificateActive.html");
                    break;
                case data.includes('#RG'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/RRHH/CertificateActive.html");
                    break;
                case data.includes('#RP'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/RRHH/GeneralReport.html");
                    break;
                case data.includes('#RL'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/RRHH/Employed.html");
                    break;

                case data.includes('#ASIS'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/RRHH/Employed.html");
                    break;

                // Recuperacion
                case data.includes('&'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/R/Rlista.html");
                    break;

                //Tecnica 
                case data.includes('DT'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/DT/CreateReport.html");
                    break;

                //Subasta
                case data.includes('^'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/SS/Collection.html");
                    break;

                //Planificación
                case data.includes('*'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/P/Plist.html");
                    break;

                //Almacen
                case data.includes('$AL'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/AL/Grafic.html");
                    break;

                case data.includes('()'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/IV/List.html");
                    break;

                //CEA
                case data.includes('@'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/CEA/AL/Create.html");
                    break;

                case data.includes('-'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/CEA/SDG/index.html");
                    break;

                case data.includes('WW'):
                    /* Crear metodo para mantenerse logeado */
                    localStorage.setItem("User", Usuario);
                    window.location.replace("/view/BNGS/INCHARGE/Assistance.html");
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
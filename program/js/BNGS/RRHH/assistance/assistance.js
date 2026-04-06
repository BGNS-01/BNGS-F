switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        $("#Identity").focus();
        setInterval(function () { currentTime() }, 100)
        setInterval(() => { $("#Identity").focus(); }, 100)

        function save() {
            var Identity = document.getElementById('Identity').value
            Identity = Identity.replaceAll("'", "-")
            debugger
            axios.get(`${url}/Employed/GetIdentityCard/${Identity}`, {
            })
                .then(function (res) {
                    axios.post(`${url}/Assistance/Post`, {
                        Name: res.data.name,
                        Identity: Identity,
                        Departament: res.data.departament,
                        Entry: new Date(),
                        Exit: new Date(),
                        DateEntry: new Date(),
                        DateExit: new Date(),
                        DateType: 'P',
                        EmployedsID: res.data.id,
                        VacationID: 0,
                    }).then(function (response) {
                        axios.get(`${url}/Employed/GetPhoto/${response.data}`, {
                            responseType: 'json'
                        })
                            .then(function (data) {
                                swal({
                                    title: "Asistencia Registrada",
                                    icon: data.data.photo,
                                    buttons: false,
                                    timer: 2000
                                });
                                generate()
                            }).catch(function (error) {
                                swal({
                                    title: "Asistencia Registrada",
                                    text: "No posee foto",
                                    icon: "success",
                                    buttons: false,
                                    timer: 2000
                                });
                                generate()
                            });
                    }).catch(function (error) {
                        axios.get(`${url}/Assistance/ConfirmRegister/${Identity}`, {
                        })
                            .then(function (res) {
                                swal({
                                    title: res.data,
                                    text: "Comuniquese con Recursos Humanos",
                                    icon: "warning",
                                    buttons: false,
                                    timer: 5000
                                });
                                clean()
                            })
                    });
                }).catch(function (error) {
                    if (error.response) {
                        debugger
                        swal({
                            title: "Empleado no encontrado",
                            text: "Comuniquese con Recursos Humanos",
                            icon: "warning",
                            buttons: false,
                            timer: 5000
                        });
                        clean()
                    }
                });
        }

        function generate() {
            document.getElementById('Identity').value = ''
            var audio = document.createElement("audio");
            audio.src = "/images/audio.ogg";
            audio.play();
            VacationEmployed()
        }

        function clean() {
            document.getElementById('Identity').value = ''
        }

        function VacationEmployed() {
            axios.get(`${url}/Assistance/VacationEmployed`, {
            })
                .then(function (res) {
                    ExitEmployed()
                }).catch(function (error) {
                    ExitEmployed()
                });
        }

        function Employed() {
            axios.get(`${url}/Assistance/Employed`, {
            })
                .then(function (res) {
                }).catch(function (error) {
                });
        }

        function ExitEmployed() {
            axios.get(`${url}/Assistance/Exit`, {
            })
                .then(function (res) {
                   // Employed()
                }).catch(function (error) {
                  //  Employed()
                });
        }

        function confirmRegister() {

        }

        function currentTime() {
            var date = new Date();
            var hh = date.getHours();
            var mm = date.getMinutes();
            var session = "AM";

            if (hh === 0) {
                hh = 12;
            }
            if (hh == 12) {
                session = "PM";
            }
            if (hh > 12) {
                hh = hh - 12;
                session = "PM";
            }

            hh = (hh < 10) ? "0" + hh : hh;
            mm = (mm < 10) ? "0" + mm : mm;

            var time = hh + ":" + mm + "" + " " + session;

            document.getElementById("clock").innerText = time;
        }


        document.getElementById('Identity').addEventListener("keyup", function (event) {
            if (event.keyCode === 13) {
                event.preventDefault();
                save()
            }
        });
        break;
}
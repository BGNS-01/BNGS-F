eventsList()
departamentsList()

function eventsList() {
    var select = document.getElementById("NameEvents");
    axios.get(`${url}/Events/GetAll`, {
        responseType: 'json'
    })
        .then(function (res) {
            var data = res.data;
            for (var i = 0; i < data.length; i++) {
                var opt = data[i].name
                var el = document.createElement("option");
                el.textContent = opt;
                el.value = data[i].id;
                select.appendChild(el);
            }
            //$(`#NameEvents`).selectpicker('refresh');
            link()
        })
        .catch(function (error) {
            if (error.response) {
                swal({
                    title: "Debe Crear un Evento Primero",
                    icon: "error",
                });
            }
        });
}

function clean() {
    $('input[type="text"]').val('');
    $('input[type="date"]').val('');
    $('input[type="number"]').val('');
    document.getElementById('Departament').value = ''
    $(`#Departament`).selectpicker('refresh');
}

function departamentsList() {
    var select = document.getElementById('Departament');
    axios.get(`${url}/Departament/GetAll`, {
        responseType: 'json'
    })
        .then(function (res) {
            var data = res.data;
            for (var i = 0; i < data.length; i++) {
                var opt = data[i].name
                var el = document.createElement("option");
                el.textContent = opt;
                el.value = opt;
                select.appendChild(el);
            }
            $('select').selectpicker('refresh');
            $('Departament').selectpicker('refresh');
        })
        .catch(function (error) {
            if (error.response) {
                swal({
                    title: "Error de Connection",
                    text: "Contactarse con Mesa de Ayuda",
                    icon: "error",
                });
            }
        });
}

function save() {
    var EventID = document.getElementById('NameEvents').value
    var Name = document.getElementById('Name').value
    var Departament = document.getElementById('Departament').value
    var Identity = document.getElementById('Identity').value
    var Address = document.getElementById('Address').value
    var Telephone = document.getElementById('Telephone').value
    var Email = document.getElementById('Email').value
    var User = "FORMULARIO ONLINE"
    var DateR = new Date()

    switch (true) {
        case EventID == '':
            swal({
                title: "Seleccione el Evento Primero",
                icon: "warning",
            });
            break;
        default:
            switch (true) {
                case Name == '' || Identity == '':
                    swal({
                        title: "Valor Nulo",
                        text: "Los * señalados son campos obligatorios",
                        icon: "warning",
                    });
                    break;
                default:
                    axios.get(`${url}/AssistanceE/GetExist/${document.getElementById('Identity').value}/${EventID}`, {
                        responseType: 'json'
                    })
                        .then(function (res) {
                            swal({
                                title: "Ha sido Inscrito en este evento",
                                icon: "success",
                            });
                            clean()
                        })
                        .catch(function (error) {
                            if (error.response) {
                                axios.post(`${url}/AssistanceE/Post/0`, {
                                    Name: Name,
                                    Identity: Identity,
                                    Address: Address,
                                    Departament: Departament,
                                    Date: DateR,
                                    Telephone: Telephone,
                                    Email: Email,
                                    Input: '',
                                    Output: '',
                                    Assistance: 'AUSENTE',
                                    User: User,
                                    EventID: +EventID
                                }).then(function (response) {
                                    swal({
                                        title: "Ha sido Agregado",
                                        icon: "success",
                                        buttons: false,
                                        timer: 3000
                                    });
                                    clean()
                                }).catch(function (error) {
                                    if (error.response) {
                                        swal({
                                            title: "Error de Connection",
                                            text: "Contactarse con Mesa de Ayuda",
                                            icon: "error",
                                        });
                                    }
                                });
                            }
                        });
                    break;
            }

            break;
    }
}

function link() {
    var link = window.location.search
    link = link.replaceAll("?", "")
    if (link != "") {
        document.getElementById('NameEvents').hidden = true
        document.getElementById('NameEvents').value = link
    } else {
        document.getElementById('NameEvents').hidden = false
    }
    $(`#NameEvents`).selectpicker('refresh');
}

function identity() {
    var identity = document.getElementById('Identity').value
    switch (true) {
        case identity.length < 11:
            break;
        case identity.length == 11:
            document.getElementById('Identity').value = [identity.slice(0, 3), '-', identity.slice(3, 10), '-', identity.slice(10, 11)].join('')
            request()
            break;
        case identity.length == 13:
            request()
            break;
    }
}

function request() {
    axios.get(`${url}/Employed/CreateIdentityCard/${document.getElementById('Identity').value}`, {
        responseType: 'json'
    })
        .then(function (res) {
            var data = res.data;
            document.getElementById('Name').value = data.name
            document.getElementById('Departament').value = data.departament
            document.getElementById('Address').value = data.address
            document.getElementById('Telephone').value = data.telephone
            document.getElementById('Email').value = data.email
        })
        .catch(function (error) {
            if (error.response) {
                document.getElementById('Name').value = ""
                document.getElementById('Departament').value = ""
                document.getElementById('Address').value = ""
                document.getElementById('Telephone').value = ""
                document.getElementById('Email').value = ""

            }
        });
}
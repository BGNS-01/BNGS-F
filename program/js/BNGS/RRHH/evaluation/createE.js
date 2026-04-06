switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        var Departament = ""
        var Dr_EmployedID = 0
        var Employed = window.location.search
        var ValueID = []
        Employed = Employed.replaceAll("?", "")
        ValueID.push(0, 0, 0)
        security()

        function NewStart() {
            axios.get(`${url}/Employed/GetId/${Employed}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    var data = res.data
                    document.getElementById('EmployedName').innerHTML = data.name
                    document.getElementById('EmployedPosition').innerHTML = data.position
                    document.getElementById('DepartamentName').innerHTML = data.departament
                    if (data.group == '' || data.group == null) {
                        swal({
                            title: "Grupo Ocupacional no registrado",
                            text: "Dirigirse a Recursos Humanos",
                            icon: "warning",
                            buttons: {
                                Ok: true

                            },
                        })
                            .then((value) => {
                                switch (value) {
                                    case "Ok":
                                        window.location.replace(`./EvDependency.html`)
                                        break;
                                    default:
                                        window.location.replace(`./EvDependency.html`)
                                        break;
                                }

                            });
                    }
                    var Group = data.group.replace('Grupo Ocupacional ', '')
                    axios.get(`${url}/Evaluation/GroupOcupational/${Group}`, {
                        responseType: 'json'
                    })
                        .then(function (res) {
                            document.getElementById('Group').innerHTML = `Formulario para Acuerdo de Desempeño Grupo Ocupacional ${res.data}`
                            if (Group <= 4) document.getElementById('GroupOcupational').innerHTML = 55
                            else document.getElementById('GroupOcupational').innerHTML = 65
                            axios.get(`${url}/DepartamentDependency/GetDirector/${document.getElementById('DepartamentName').innerHTML}/${localStorage.getItem("User")}`, {
                                responseType: 'json'
                            })
                                .then(function (res) {
                                    Dr_EmployedID = res.data.id
                                    document.getElementById('Dr_Employed').innerHTML = res.data.name
                                    document.getElementById('Dr_Position').innerHTML = res.data.position

                                })
                        })
                        .catch(function (error) {
                            if (error.response) {
                                swal({
                                    title: "Grupo Ocupacional no registrado",
                                    text: "Dirigirse a Recursos Humanos",
                                    icon: "error",
                                });
                            }
                        });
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

        function LastYear(Year) {
            NewStart()
            axios.get(`${url}/Evaluation/GetByID/${Employed}/${Year}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    var tbl = document.getElementById("tbody"); // Get the table
                    tbl.removeChild(tbl.getElementsByTagName("tr")[0]);
                    tbl.removeChild(tbl.getElementsByTagName("tr")[0]);
                    var dataEv = res.data
                    GenerateTr(dataEv)
                })
        }

        function GetAll() {
            axios.get(`${url}/Evaluation/GetYear`, {
                responseType: 'json'
            })
                .then(function (res) {
                    document.getElementById('Year').value = res.data

                    axios.get(`${url}/Evaluation/GetByID/${Employed}/${res.data - 1}`, {
                        responseType: 'json'
                    })
                        .then(function (res) {
                            swal({
                                title: `Desea cargar las Metas, Ponderación y Evidencia del año anterior?`,
                                icon: `warning`,
                                buttons: {
                                    cancel: "Cancelar",
                                    Ok: true

                                },
                            })
                                .then((value) => {
                                    switch (value) {
                                        case "Ok":
                                            LastYear(document.getElementById('Year').value - 1)
                                            break;
                                        default:
                                            NewStart()
                                            break;
                                    }

                                });
                        })
                        .catch(function (error) {
                            NewStart()
                        });
                })
        }

        function GenerateTr(List) {
            ValueID.push(0)
            var tbody = document.getElementById('tbody')
            for (i = 0; i < List.length; i++) {
                ValueID.push(List[i].id)
                var OtherTr = document.createElement('tr')
                var th = document.createElement('th')
                th.id = `No${List[i].no}`
                th.innerHTML = List[i].no

                var tdGoal = document.createElement('td')
                var Goal = document.createElement('textarea')
                Goal.id = `Goal${List[i].no}`
                Goal.value = List[i].goal

                var tdQuantity = document.createElement('td')
                var spanQuantity = document.createElement('span')
                spanQuantity.className = `badge`
                var Quantity = document.createElement('input')
                Quantity.id = `Quantity${List[i].no}`
                Quantity.setAttribute("type", "number")
                Quantity.value = List[i].quantity
                Quantity.onkeyup = function () { TotalQuantity() }
                Quantity.onkeypress = function () { TotalQuantity() }

                var tdEvidence = document.createElement('td')
                var Evidence = document.createElement('textarea')
                Evidence.id = `Evidence${List[i].no}`
                Evidence.value = List[i].evidence

                var tdCalification = document.createElement('td')
                var spanCalification = document.createElement('span')
                spanCalification.className = `badge`
                var Calification = document.createElement('input')
                Calification.id = `Calification${List[i].no}`
                Calification.setAttribute("type", "number")
                Calification.onkeyup = function () { TotalCalif() }
                Calification.onkeypress = function () { TotalCalif() }

                var tdObservations = document.createElement('td')
                var Observations = document.createElement('textarea')
                Observations.id = `Observations${List[i].no}`


                OtherTr.appendChild(th)
                OtherTr.appendChild(tdGoal)
                tdGoal.appendChild(Goal)

                OtherTr.appendChild(tdQuantity)
                tdQuantity.appendChild(spanQuantity)
                spanQuantity.appendChild(Quantity)

                OtherTr.appendChild(tdEvidence)
                tdEvidence.appendChild(Evidence)

                OtherTr.appendChild(tdCalification)
                tdCalification.appendChild(spanCalification)
                spanCalification.appendChild(Calification)

                OtherTr.appendChild(tdObservations)
                tdObservations.appendChild(Observations)
                tbody.appendChild(OtherTr)
                TotalQuantity()
            }
        }
        break;
}

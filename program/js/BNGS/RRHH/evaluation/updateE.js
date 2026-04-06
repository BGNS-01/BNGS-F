switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        var Departament = ""
        var Dr_EmployedID = 0
        var Year = 0
        var Position = 0
        var Employed = window.location.search
        var ValueID = []
        Employed = Employed.replaceAll("?", "")
        Position = Employed.indexOf("-", "")
        Year = Employed.substring(Position + 1, Position.length)
        Employed = Employed.substring(0, Position)

        security()

        function GetAll() {
            axios.get(`${url}/Evaluation/GetByID/${Employed}/${Year}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    var dataEv = res.data
                    document.getElementById('Year').value = dataEv[0].year
                    document.getElementById('GroupOcupational').innerHTML = dataEv[0].total

                    axios.get(`${url}/Employed/GetId/${Employed}`, {
                        responseType: 'json'
                    })
                        .then(function (res) {
                            var data = res.data
                            document.getElementById('EmployedName').innerHTML = data.name
                            document.getElementById('EmployedPosition').innerHTML = data.position
                            document.getElementById('DepartamentName').innerHTML = data.departament
                            var Group = data.group.replace('Grupo Ocupacional ', '')
                            axios.get(`${url}/Evaluation/GroupOcupational/${Group}`, {
                                responseType: 'json'
                            })
                                .then(function (res) {
                                    document.getElementById('Group').innerHTML = `Formulario para Acuerdo de Desempeño Grupo Ocupacional ${res.data}`

                                    axios.get(`${url}/Employed/GetId/${dataEv[0].dr_EmployedID}`, {
                                        responseType: 'json'
                                    })
                                        .then(function (res) {
                                            Dr_EmployedID = res.data.id
                                            document.getElementById('Dr_Employed').innerHTML = res.data.name
                                            document.getElementById('Dr_Position').innerHTML = res.data.position
                                            GenerateTr(dataEv)
                                            axios.get(`${url}/EvaluationTracking/GetById/${Employed}`, {
                                                responseType: 'json'
                                            })
                                                .then(function (res) {
                                                    var result = res.data
                                                    result = result.replaceAll("\n", "<br>")
                                                    if (result != "" || result != null)
                                                        document.getElementById("alertObservation").hidden = false
                                                    document.getElementById("alertObservation").innerHTML = `<strong> Observaciones Realizadas</strong><br>${result}`

                                                })
                                        })
                                })
                        })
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
                Calification.value = List[i].calification

                var tdObservations = document.createElement('td')
                var Observations = document.createElement('textarea')
                Observations.id = `Observations${List[i].no}`
                Observations.value = List[i].observation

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

        function update() {
            var tbodyRowCount = table.tBodies[0].rows.length + 1;
            if (document.getElementById('Year').value == "") {
                swal({
                    title: "Debe completar el Campo Año para continuar",
                    icon: "warning",
                });
            } else {
                for (var i = 1; i < tbodyRowCount; i++) {
                    axios.put(`${url}/Evaluation/Put/${ValueID[i]}`, {
                        ID: +ValueID[i],
                        No: +document.getElementById(`No${i}`).innerHTML,
                        Goal: document.getElementById(`Goal${i}`).value,
                        Quantity: +document.getElementById(`Quantity${i}`).value,
                        Total: +document.getElementById(`Total`).innerHTML,
                        Evidence: document.getElementById(`Evidence${i}`).value,
                        Calification: +document.getElementById(`Calification${i}`).value,
                        Observation: document.getElementById(`Observations${i}`).value,
                        Year: +document.getElementById(`Year`).value,
                        Em_EmployedID: +Employed,
                        EmployedID: +Employed,
                        Dr_EmployedID: +Dr_EmployedID,
                        User: localStorage.getItem('User')
                    }).then(function (response) {
                        waiting()

                        if (i == tbodyRowCount) {
                            swal({
                                title: "Acuerdo de Desempeño Guardado",
                                icon: "success",
                                timer: 3000
                            });
                            window.location.replace(`./EvDependency.html`)
                        }

                    })
                }

            }
        }
        break;
}

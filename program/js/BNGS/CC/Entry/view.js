switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        var DateA = new Date()
        var Day = ''
        var Month = ''
        var DepartamentActual = 0;
        var SendDepartament = 0;
        var SendDepartamentStrin = "";
        var DepartamentActualString = ""
        var ComunicationTrackingsID = 0
        var ComunicationID = 0
        var SendDepartamentString = []
        var GetRepresentative = ""
        var GetSubject = ""
        var No = 0
        var Nameuser = ""
        var Pdf = ""
        var TypeUser = ''

        List('Departament', "Departament")
        view()

        // Principal List
        function Get() {
            waiting()
            var link = window.location.search
            link = link.replaceAll("?", "")
            //Request Get Datatable
            axios.get(`${url}/ComunicationTrackings/ConfirmUser/${link}/${localStorage.getItem("User")}/View`, {
                responseType: 'json'
            })
                .then(function (res) {
                    swal({
                        title: "Datos cargados correctamente",
                        icon: "success",
                        timer: 2000
                    });
                    axios.get(`${url}/ComunicationTrackings/GetById/${link}`, {
                        responseType: 'json'
                    })
                        .then(function (res) {
                            var data = res.data;
                            DepartamentActual = data.addressedToID
                            DepartamentActualString = data.addressedTo
                            SendDepartamentStrin = data.documentLocation
                            ComunicationTrackingsID = data.id
                            ComunicationID = data.comunicationID
                            GetRepresentative = data.representative
                            GetSubject = data.subject
                            No = data.no
                            axios.get(`${url}/Departament/GetID/${data.documentLocation}`, {
                                responseType: 'json'
                            })
                                .then(function (res) {
                                    SendDepartament = +res.data

                                })
                            axios.get(`${url}/ComunicationHistory/TrackingState/${data.comunicationID}/${data.addressedTo}`, {
                                responseType: 'json'
                            })
                                .then(function (res) {
                                    seeData(data)
                                })
                                .catch(function (error) {
                                    axios.get(`${url}/Register/GetName/${localStorage.getItem("User")}`, {
                                        responseType: 'json'
                                    })
                                        .then(function (res) {
                                            seeData(data)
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
                })
                .catch(function (error) {
                    swal({
                        title: error.response.data,
                        icon: "error",
                    });
                    window.location.replace(`./Received.html`)
                });
        }

        function seeData(data) {
            document.getElementById("UserData").innerHTML = `${data.user} - ${data.documentLocation}`
            document.getElementById("DateData").innerHTML = `${data.dateC.substring(0, 10)}`
            document.getElementById("HourData").innerHTML = `${data.dateC.substring(10, data.dateC.length)}`
            document.getElementById("SubjectData").innerHTML = `${data.subject}`
            document.getElementById("observationsData").innerHTML = `Observación - ${data.observations}`
            document.getElementById("pdfid").id = data.id
            document.getElementById(data.id).name = data.addressedToID

            axios.get(`${url}/ComunicationTrackings/GetPDF/${data.id}/${data.addressedToID}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        document.getElementById(data.id).hidden = false
                    }
                })
                .catch(function (error) {
                    if (error.response) {
                        document.getElementById(data.id).hidden = true
                    }
                });
            axios.get(`${url}/Employed/GetPdfByUser/${data.user}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    document.getElementById("Image").src = `${res.data}`
                })
                .catch(function (error) {
                    document.getElementById("Image").src = ``
                });
            axios.get(`${url}/Comunication/GetData/${data.comunicationID}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    document.getElementById("CCData").innerHTML = `To: ${res.data.addressedTo}`
                })

            TypeDocument(data, "bodyData")
            if (data.comunicationTrackingsID == 0 || data.comunicationTrackingsID == null) {
            }
            else {
                confirmResend(data.comunicationTrackingsID, "GeneralID")
            }

        }

        setInterval(() => {
            GetDespacho()
        }, 30000);
        break;
}
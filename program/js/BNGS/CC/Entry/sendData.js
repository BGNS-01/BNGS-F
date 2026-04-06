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
        document.getElementById('GeneralID').hidden = true
        document.getElementById('DataDiv').hidden = true

        List('Departament', "Departament")
        view()

        // Principal List
        function Get() {
            waiting()
            var link = window.location.search
            link = link.replaceAll("?", "")
            //Request Get Datatable
            axios.get(`${url}/ComunicationTrackings/ConfirmUser/${link}/${localStorage.getItem("User")}/SendData`, {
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
                            document.getElementById("CodeDG").value = data.codeDG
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
                            axios.get(`${url}/ComunicationHistory/GetDepartamentSend/${data.documentLocation}/${data.comunicationID}`, {
                                responseType: 'json'
                            })
                                .then(function (res) {
                                    for (var i = 0; i < res.data.length; i++) {
                                        axios.get(`${url}/Departament/GetID/${res.data[i].addressedTo}`, {
                                            responseType: 'json'
                                        })
                                            .then(function (res) {
                                                SendDepartamentString.push(res.data)
                                            })
                                    }
                                })

                            axios.get(`${url}/ComunicationHistory/TrackingState/${data.comunicationID}/${data.addressedTo}`, {
                                responseType: 'json'
                            })
                                .then(function (res) {
                                    seeData(data)
                                })
                                .catch(function (error) {
                                    seeData(data)
                                });
                            e.stopPropagation()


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
                    debugger
                    swal({
                        title: error.response.data,
                        icon: "error",
                    });
                    window.location.replace(`./Received.html`)
                });
        }

        function seeData(data) {
            document.getElementById("Checkout").value = data.checkout
            if (document.getElementById("Checkout").value == "" || document.getElementById("Checkout").value == null) {
                document.getElementById("Checkout").hidden = false
            } else {
                document.getElementById("Checkout").hidden = true
            }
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

        function save() {
            var Save = document.getElementById("save").name
            var Date = Date
            var DateC = `${Day}-${Month}-${DateA.getFullYear()}`
            var Checkout = document.getElementById("Checkout").value
            var State = 'Enviado'
            var Category = 'En Proceso'
            var TypeDocument = 'ENTRADA'
            var ComunicationTrackingID = 0
            waiting()

            if (Save == 'answer') {
                Category = "Finalizado"
                var DateComunication = "0001-01-01"
                var DateFinalization = "0001-01-01"
                var DateF = "0001-01-01"
                var DateCom = "0001-01-01"
                var Sender = ""
                var User = localStorage.getItem('User')
                var Body = document.getElementById('Body')
                var text = document.forms[0].Body.value;
                Body = text.replace(/\r?\n/g, '<br />');

                var Reference = ""
                var Representative = GetRepresentative
                var Name = ""
                var Identity = ""
                var Subject = `RESPUESTA - ${GetSubject}`
                var NoTrade = ""
                var Annexed = ""
                var TypeInput = "ENVIOS DEPARTAMENTALES"
                var Observations = ""
                var ServiceID = 0
                var Requirements = ""
                var DocumentLocation = DepartamentActualString
                var AddressedTo = $("#Departament option:selected").append(",").text();
                var Days = 0
                var CodeDG = document.getElementById("CodeDG").value
                var SpecificUser = "WW"
                var DepartamentID = +document.getElementById("Departament").value
                var AddressedToID = +document.getElementById("Departament").value

                var selectedFile = document.getElementById("pdfFile").files;
                if (selectedFile.length == 0) {
                    Pdf = ""
                    sendCreate(Days, TypeInput, Name, Identity, Representative, NoTrade, No, Date, DateC, DateComunication, DateCom, DateFinalization, DateF, Subject, Annexed, Reference, Sender, Body, Observations, User, SpecificUser, State, Category, TypeDocument, DocumentLocation, AddressedTo, Requirements, CodeDG, ServiceID, Pdf, DepartamentID, AddressedToID, Checkout, ComunicationTrackingID)
                }
                //Check File is not Empty
                if (selectedFile.length > 0) {
                    // Select the very first file from list
                    var fileToLoad = selectedFile[0];
                    // FileReader function for read the file.
                    var fileReader = new FileReader();
                    var base64 = ''
                    // Convert data to base64
                    fileReader.readAsDataURL(fileToLoad);

                    // Onload of file read the file content
                    fileReader.onload = function (fileLoadedEvent) {
                        base64 = fileLoadedEvent.target.result;
                        Pdf = base64
                        sendCreate(Days, TypeInput, Name, Identity, Representative, NoTrade, No, Date, DateC, DateComunication, DateCom, DateFinalization, DateF, Subject, Annexed, Reference, Sender, Body, Observations, User, SpecificUser, State, Category, TypeDocument, DocumentLocation, AddressedTo, Requirements, CodeDG, ServiceID, Pdf, DepartamentID, AddressedToID, Checkout, ComunicationTrackingID)

                    };
                }
            }
            if (Save == "asign") {
                axios.get(`${url}/ComunicationTrackings/GetById/${ComunicationTrackingsID}`, {
                    responseType: 'json'
                })
                    .then(function (res) {
                        ComunicationTrackingID = res.data.comunicationTrackingsID
                        var DateComunication = res.data.dateComunication
                        var DateFinalization = res.data.dateFinalization
                        var DateF = res.data.dateF
                        var DateCom = res.data.dateCom
                        No = res.data.no
                        var Sender = res.data.sender
                        var User = res.data.user
                        var Body = res.data.body
                        var Reference = res.data.reference
                        var Representative = res.data.representative
                        var Name = res.data.name
                        var Identity = res.data.identity
                        var Subject = res.data.subject
                        var NoTrade = res.data.noTrade
                        var Annexed = res.data.annexed
                        var TypeInput = res.data.typeInput
                        var Observations = res.data.observations + `<br /> ${Nameuser}:${document.getElementById("Observations").value}`
                        var ServiceID = res.data.serviceID
                        var Requirements = res.data.requirements
                        var DocumentLocation = res.data.documentLocation
                        var AddressedTo = res.data.addressedTo
                        var Days = res.data.days
                        var CodeDG = res.data.codeDG
                        var SpecificUser = document.getElementById("SpecificUser").value
                        var DepartamentID = res.data.departamentID
                        var AddressedToID = res.data.addressedToID

                        if (SpecificUser == "") {
                            swal({
                                title: "Valor Nulo",
                                text: "Debe seleccionar el Personal Específico",
                                icon: "warning",
                            });
                        } else {
                            var selectedFile = document.getElementById("pdfFile").files;
                            if (selectedFile.length == 0) {
                                Pdf = ""
                                sendCreate(Days, TypeInput, Name, Identity, Representative, NoTrade, No, Date, DateC, DateComunication, DateCom, DateFinalization, DateF, Subject, Annexed, Reference, Sender, Body, Observations, User, SpecificUser, State, Category, TypeDocument, DocumentLocation, AddressedTo, Requirements, CodeDG, ServiceID, Pdf, DepartamentID, AddressedToID, Checkout, ComunicationTrackingID)
                            }
                            //Check File is not Empty
                            if (selectedFile.length > 0) {
                                // Select the very first file from list
                                var fileToLoad = selectedFile[0];
                                // FileReader function for read the file.
                                var fileReader = new FileReader();
                                var base64 = ''
                                // Convert data to base64
                                fileReader.readAsDataURL(fileToLoad);

                                // Onload of file read the file content
                                fileReader.onload = function (fileLoadedEvent) {
                                    base64 = fileLoadedEvent.target.result;
                                    Pdf = base64
                                    sendCreate(Days, TypeInput, Name, Identity, Representative, NoTrade, No, Date, DateC, DateComunication, DateCom, DateFinalization, DateF, Subject, Annexed, Reference, Sender, Body, Observations, User, SpecificUser, State, Category, TypeDocument, DocumentLocation, AddressedTo, Requirements, CodeDG, ServiceID, Pdf, DepartamentID, AddressedToID, Checkout, ComunicationTrackingID)

                                };
                            }
                        }
                    })
            }
            if (Save == "resend") {
                axios.get(`${url}/ComunicationTrackings/GetById/${ComunicationTrackingsID}`, {
                    responseType: 'json'
                })
                    .then(function (res) {
                        ComunicationTrackingID = res.data.id
                        Category = "Finalizado"
                        No = res.data.no
                        var DateComunication = "0001-01-01"
                        var DateFinalization = "0001-01-01"
                        var DateF = "0001-01-01"
                        var DateCom = "0001-01-01"
                        var Sender = ""
                        var User = localStorage.getItem('User')
                        var Body = document.getElementById('Body')
                        var text = document.forms[0].Body.value;
                        Body = text.replace(/\r?\n/g, '<br />');
                        var Reference = ""
                        var Representative = ""
                        var Name = ""
                        var Identity = ""
                        var Subject = res.data.subject
                        var NoTrade = ""
                        var Annexed = ""
                        var TypeInput = "ENVIOS DEPARTAMENTALES"
                        var Observations = ""
                        var ServiceID = 0
                        var Requirements = ""
                        var DocumentLocation = DepartamentActualString
                        var AddressedTo = $("#Departament option:selected").append(",").text();
                        var Days = 0
                        var CodeDG = document.getElementById("CodeDG").value
                        var SpecificUser = "WW"
                        var DepartamentID = +document.getElementById("Departament").value
                        var AddressedToID = +document.getElementById("Departament").value

                        var selectedFile = document.getElementById("pdfFile").files;
                        if (selectedFile.length == 0) {

                            Pdf = ""
                            sendCreate(Days, TypeInput, Name, Identity, Representative, NoTrade, No, Date, DateC, DateComunication, DateCom, DateFinalization, DateF, Subject, Annexed, Reference, Sender, Body, Observations, User, SpecificUser, State, Category, TypeDocument, DocumentLocation, AddressedTo, Requirements, CodeDG, ServiceID, Pdf, DepartamentID, AddressedToID, Checkout, ComunicationTrackingID)
                        }
                        //Check File is not Empty
                        if (selectedFile.length > 0) {
                            // Select the very first file from list
                            var fileToLoad = selectedFile[0];
                            // FileReader function for read the file.
                            var fileReader = new FileReader();
                            var base64 = ''
                            // Convert data to base64
                            fileReader.readAsDataURL(fileToLoad);

                            // Onload of file read the file content
                            fileReader.onload = function (fileLoadedEvent) {

                                base64 = fileLoadedEvent.target.result;
                                Pdf = base64
                                sendCreate(Days, TypeInput, Name, Identity, Representative, NoTrade, No, Date, DateC, DateComunication, DateCom, DateFinalization, DateF, Subject, Annexed, Reference, Sender, Body, Observations, User, SpecificUser, State, Category, TypeDocument, DocumentLocation, AddressedTo, Requirements, CodeDG, ServiceID, Pdf, DepartamentID, AddressedToID, Checkout, ComunicationTrackingID)

                            };
                        }
                    })
            }

        }

        function sendCreate(Days, TypeInput, Name, Identity, Representative, NoTrade, No, Date, DateC, DateComunication, DateCom, DateFinalization, DateF, Subject, Annexed, Reference, Sender, Body, Observations, User, SpecificUser, State, Category, TypeDocument, DocumentLocation, AddressedTo, Requirements, CodeDG, ServiceID, Pdf, DepartamentID, AddressedToID, Checkout, ComunicationTrackingID) {
            axios.post(`${url}/ComunicationMonitoring/Post`, {
                TypeInput: TypeInput,
                Name: Name,
                Identity: Identity,
                Representative: Representative,
                NoTrade: NoTrade,
                No: +No,
                Date: Date,
                DateC: DateC,
                DateComunication: DateComunication,
                DateCom: DateCom,
                DateFinalization: DateFinalization,
                DateF: DateF,
                Subject: Subject,
                Reference: Reference,
                Annexed: Annexed,
                Sender: Sender,
                Body: Body,
                Observations: Observations,
                User: localStorage.getItem('User'),
                SpecificUser: SpecificUser,
                State: State,
                Category: Category,
                TypeDocument: TypeDocument,
                DocumentLocation: DepartamentActualString,
                AddressedTo: DepartamentActualString,
                Requirements: Requirements,
                Checkout: Checkout,
                CodeDG: CodeDG,
                PDF: "",
                ServiceID: ServiceID,
                DepartamentID: DepartamentID,
                ComunicationID: +ComunicationID,
                AddressedToID: +AddressedToID,
            }).then(function (response) {
                axios.get(`${url}/ComunicationTrackings/UpdateOut/${ComunicationTrackingsID}`, {
                    responseType: 'json'
                })
                    .then(function (res) {
                        axios.post(`${url}/ComunicationTrackings/Post`, {
                            TypeInput: TypeInput,
                            Name: Name,
                            Identity: Identity,
                            Representative: Representative,
                            NoTrade: NoTrade,
                            No: +No,
                            Date: Date,
                            DateC: DateC,
                            DateComunication: DateComunication,
                            Reference: Reference,
                            DateCom: DateCom,
                            DateFinalization: DateFinalization,
                            Body: Body,
                            DateF: DateF,
                            Subject: Subject,
                            Annexed: Annexed,
                            Sender: Sender,
                            Observations: Observations,
                            User: User,
                            SpecificUser: SpecificUser,
                            State: State,
                            Category: Category,
                            TypeDocument: TypeDocument,
                            DocumentLocation: DocumentLocation,
                            AddressedTo: AddressedTo,
                            Requirements: Requirements,
                            Checkout: Checkout,
                            CodeDG: CodeDG,
                            PDF: Pdf,
                            ServiceID: ServiceID,
                            DepartamentID: DepartamentID,
                            ComunicationID: +ComunicationID,
                            AddressedToID: +AddressedToID,
                            ComunicationTrackingsID: +ComunicationTrackingID
                        }).then(function (response) {
                            axios.post(`${url}/ComunicationHistory/Post`, {
                                Date: Date,
                                DateC: DateC,
                                Subject: Subject,
                                User: localStorage.getItem('User'),
                                SpecificUser: SpecificUser,
                                State: State,
                                Category: Category,
                                DocumentLocation: DepartamentActualString,
                                AddressedTo: AddressedTo,
                                ComunicationID: +ComunicationID,
                                ComunicationTrackingID: +response.data
                            }).then(function (response) {
                                swal({
                                    title: " Información Enviada",
                                    icon: "success",
                                    buttons: false,
                                    timer: 3000
                                });
                                window.location.replace(`./Received.html`)
                            }).catch(function (error) {
                                if (error.response) {
                                    swal({
                                        title: "Error de Connection",
                                        text: "Contactarse con Mesa de Ayuda",
                                        icon: "error",
                                    });
                                }
                            });
                        }).catch(function (error) {
                            if (error.response) {
                                swal({
                                    title: "Error de Connection",
                                    text: "Contactarse con Mesa de Ayuda",
                                    icon: "error",
                                });
                            }
                        });
                    }).catch(function (error) {
                        if (error.response) {
                            swal({
                                title: "Error de Connection",
                                text: "Contactarse con Mesa de Ayuda",
                                icon: "error",
                            });
                        }
                    });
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

        function terminate() {
            $('#modalTerminate').modal();
            document.getElementById('DataDiv').hidden = true
        }

        function terminateCorrect() {

            if (document.getElementById("Terminate").value == "")

                swal({
                    title: "Campo vacío",
                    text: "Debe completar el campo Tipo de Documento para continuar",
                    icon: "warning",
                });
            else

                swal({
                    title: `Seguro desea Concluir el Proceso totalmente?`,
                    icon: `warning`,
                    buttons: {
                        cancel: "Cancelar",
                        Ok: true

                    },
                })
                    .then((value) => {
                        switch (value) {
                            case "Ok":
                                var Date = Date
                                var DateC = `${Day}-${Month}-${DateA.getFullYear()}`
                                var Checkout = document.getElementById("Checkout").value
                                var State = document.getElementById("Terminate").value
                                var Category = 'Finalizado'
                                var TypeDocument = 'SALIDA'
                                var ComunicationTrackingID = 0
                                var Observations = document.getElementById("ObservationsTerminate").value

                                axios.get(`${url}/ComunicationTrackings/GetById/${ComunicationTrackingsID}`, {
                                    responseType: 'json'
                                })
                                    .then(function (res) {
                                        var ID = res.data.id
                                        ComunicationTrackingID = res.data.comunicationTrackingsID
                                        var DateComunication = res.data.dateComunication
                                        var DateFinalization = res.data.dateFinalization
                                        var DateF = res.data.dateF
                                        var DateCom = res.data.dateCom
                                        No = res.data.no
                                        var Sender = res.data.senderF
                                        var User = res.data.user
                                        var Body = res.data.body
                                        var Reference = res.data.reference
                                        var Representative = res.data.representative
                                        var Name = res.data.name
                                        var Identity = res.data.identity
                                        var Subject = res.data.subject
                                        var NoTrade = res.data.noTrade
                                        var Annexed = res.data.annexed
                                        var TypeInput = res.data.typeInput
                                        var ServiceID = res.data.serviceID
                                        var Requirements = res.data.requirements
                                        var DocumentLocation = res.data.documentLocation
                                        var AddressedTo = res.data.addressedTo
                                        var Days = res.data.days
                                        var CodeDG = res.data.codeDG
                                        var SpecificUser = res.data.specificUser
                                        var DepartamentID = res.data.departamentID
                                        var AddressedToID = res.data.addressedToID
                                        axios.post(`${url}/ComunicationMonitoring/Post`, {
                                            TypeInput: TypeInput,
                                            Name: Name,
                                            Identity: Identity,
                                            Representative: Representative,
                                            NoTrade: NoTrade,
                                            No: +No,
                                            Date: Date,
                                            DateC: DateC,
                                            DateComunication: DateComunication,
                                            DateCom: DateCom,
                                            DateFinalization: DateFinalization,
                                            DateF: DateF,
                                            Subject: Subject,
                                            Reference: Reference,
                                            Annexed: Annexed,
                                            Sender: Sender,
                                            Body: Body,
                                            Observations: Observations,
                                            User: localStorage.getItem('User'),
                                            SpecificUser: SpecificUser,
                                            State: State,
                                            Category: Category,
                                            TypeDocument: TypeDocument,
                                            DocumentLocation: DepartamentActualString,
                                            AddressedTo: DepartamentActualString,
                                            Requirements: Requirements,
                                            Checkout: Checkout,
                                            CodeDG: CodeDG,
                                            PDF: Checkout,
                                            ServiceID: ServiceID,
                                            DepartamentID: DepartamentID,
                                            ComunicationID: +ComunicationID,
                                            AddressedToID: +AddressedToID,
                                        }).then(function (response) {
                                            axios.put(`${url}/ComunicationTrackings/Put/${ID}`, {
                                                ID: ID,
                                                TypeInput: TypeInput,
                                                Name: Name,
                                                Identity: Identity,
                                                Representative: Representative,
                                                NoTrade: NoTrade,
                                                No: +No,
                                                Date: Date,
                                                DateC: DateC,
                                                DateComunication: DateComunication,
                                                Reference: Reference,
                                                DateCom: DateCom,
                                                DateFinalization: DateFinalization,
                                                Body: Body,
                                                DateF: DateF,
                                                Subject: Subject,
                                                Annexed: Annexed,
                                                Sender: Sender,
                                                Observations: Observations,
                                                User: User,
                                                SpecificUser: SpecificUser,
                                                State: State,
                                                Category: Category,
                                                TypeDocument: TypeDocument,
                                                DocumentLocation: DocumentLocation,
                                                AddressedTo: AddressedTo,
                                                Requirements: Requirements,
                                                Checkout: Checkout,
                                                CodeDG: CodeDG,
                                                PDF: Pdf,
                                                ServiceID: ServiceID,
                                                DepartamentID: DepartamentID,
                                                ComunicationID: +ComunicationID,
                                                AddressedToID: +AddressedToID,
                                                ComunicationTrackingsID: +ComunicationTrackingID
                                            }).then(function (response) {
                                                axios.get(`${url}/Comunication/GetData/${ComunicationID}`, {
                                                    responseType: 'json'
                                                })
                                                    .then(function (res) {
                                                        axios.put(`${url}/Comunication/Put/${ComunicationID}/-1`, {
                                                            ID: +ComunicationID,
                                                            TypeInput: res.data.typeInput,
                                                            Name: res.data.name,
                                                            Identity: res.data.identity,
                                                            Representative: res.data.representative,
                                                            NoTrade: res.data.noTrade,
                                                            No: res.data.no,
                                                            Date: Date,
                                                            DateC: DateC,
                                                            DateComunication: res.data.dateComunication,
                                                            DateCom: res.data.dateCom,
                                                            DateFinalization: res.data.dateFinalization,
                                                            DateF: res.data.dateF,
                                                            Subject: res.data.subject,
                                                            Annexed: res.data.annexed,
                                                            Reference: res.data.reference,
                                                            Sender: res.data.sender,
                                                            Body: res.data.body,
                                                            Observations: Observations,
                                                            User: localStorage.getItem('User'),
                                                            SpecificUser: res.data.SpecificUser,
                                                            State: State,
                                                            Category: Category,
                                                            TypeDocument: res.data.typeDocument,
                                                            DocumentLocation: DocumentLocation,
                                                            AddressedTo: AddressedTo,
                                                            AddressedToID: +AddressedToID,
                                                            Requirements: res.data.Requirements,
                                                            Checkout: res.data.checkout,
                                                            CodeDG: res.data.codeDG,
                                                            PDF: res.data.pdf,
                                                            DepartamentID: DepartamentID,
                                                            ServiceID: +ServiceID
                                                        }).then(function (response) {
                                                            axios.post(`${url}/ComunicationHistory/Post`, {
                                                                Date: Date,
                                                                DateC: DateC,
                                                                Subject: Subject,
                                                                User: localStorage.getItem('User'),
                                                                SpecificUser: SpecificUser,
                                                                State: State,
                                                                Category: Category,
                                                                DocumentLocation: DepartamentActualString,
                                                                AddressedTo: "ESPERA DE ENTREGA",
                                                                ComunicationID: +ComunicationID,
                                                                ComunicationTrackingID: +response.data
                                                            }).then(function (response) {
                                                                $('#modalTerminate').modal('hide');
                                                                swal({
                                                                    title: " Información Enviada",
                                                                    icon: "success",
                                                                    buttons: false,
                                                                    timer: 3000
                                                                });
                                                                window.location.replace(`./Received.html`)
                                                            }).catch(function (error) {
                                                                if (error.response) {
                                                                    swal({
                                                                        title: "Error de Connection",
                                                                        text: "Contactarse con Mesa de Ayuda",
                                                                        icon: "error",
                                                                    });
                                                                }
                                                            });
                                                        }).catch(function (error) {
                                                            if (error.response) {
                                                                swal({
                                                                    title: "Error de Connection",
                                                                    text: "Contactarse con Mesa de Ayuda",
                                                                    icon: "error",
                                                                });
                                                            }
                                                        });
                                                    }).catch(function (error) {
                                                        if (error.response) {
                                                            swal({
                                                                title: "Error de Connection",
                                                                text: "Contactarse con Mesa de Ayuda",
                                                                icon: "error",
                                                            });
                                                        }
                                                    });
                                            }).catch(function (error) {
                                                if (error.response) {
                                                    swal({
                                                        title: "Error de Connection",
                                                        text: "Contactarse con Mesa de Ayuda",
                                                        icon: "error",
                                                    });
                                                }
                                            });
                                        }).catch(function (error) {
                                            if (error.response) {
                                                swal({
                                                    title: "Error de Connection",
                                                    text: "Contactarse con Mesa de Ayuda",
                                                    icon: "error",
                                                });
                                            }
                                        });
                                    })
                                break;
                            default:
                                break;
                        }

                    });

        }

        document.getElementById('Departament').addEventListener("change", function (event) {
            if (document.getElementById("Departament").value == DepartamentActual) {
                employedList(DepartamentActual)
                document.getElementById("SpecificUser").hidden = false
            }
        });

        setInterval(() => {
            GetDespacho()
        }, 30000);
        break;
}
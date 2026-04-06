switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        var ComunicationTrackingsID = 0
        var Day = ''
        var Month = ''
        var DateA = new Date()
        var DepartamentActualString = ""
        var ComunicationID = 0
        List('Departament', "Departament")
        confirmUser()

        function Get() {
            //Request Get Datatable
            axios.get(`${url}/Comunication/GetServices`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        $(document).ready(function () {
                            var table = $('#table').DataTable({
                                //Agregando datos recibidos a aray data
                                data: res.data,
                                //Columnas de las tablas
                                columns: [
                                    { data: 'id', "visible": false },
                                    {
                                        data: null,
                                        className: "center",
                                        defaultContent: "<div style=\"text-align: center\" id=\"entregadodiv\"><button data-toggle=\"tooltip\" title=\"Entregado\" data-placement=\"top\" id=\"entregateB\" class=\"btn btn-outline-danger\">Entregar</button></div>"
                                    },
                                    { data: 'no' },
                                    { data: 'codeDG' },
                                    { data: 'documentLocation' },
                                    { data: 'addressedTo' },
                                    { data: 'user' },
                                    { data: 'subject' },
                                    { data: 'dateC' },
                                    { data: 'state' },
                                    { data: 'category' },
                                    { data: 'name' },
                                    { data: 'identity' },
                                    { data: 'representative' },
                                    { data: 'noTrade' },
                                    { data: 'dateCom' },
                                    { data: 'reference' },
                                    { data: 'annexed' },
                                    { data: 'sender' },
                                    { data: 'observations' },
                                ],
                                "order": [[0, "desc"]],
                                aLengthMenu: [[50], [50]],

                                //Cambiando el Lenguaje por defecto a Español
                                language: {
                                    "sProcessing": "Procesando...",
                                    "sLengthMenu": "",
                                    "sZeroRecords": "No se encontraron resultados",
                                    "sEmptyTable": "Ningún dato disponible en esta tabla",
                                    "sInfo": "_START_ - _END_ de _TOTAL_",
                                    "sInfoEmpty": "",
                                    "sInfoFiltered": "(filtrado de _MAX_ registros)",
                                    "sInfoPostFix": "",
                                    "sSearch": "Buscar:",
                                    "sUrl": "",
                                    "sInfoThousands": ",",
                                    "sLoadingRecords": "Cargando...",
                                    "oPaginate": {
                                        "sFirst": "Primero",
                                        "sLast": "Último",
                                        "sNext": ">",
                                        "sPrevious": "<"
                                    },
                                    "oAria": {
                                        "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
                                        "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                                    }
                                }
                            })

                            $('#table tbody').on('click', 'tr', function () {
                                var data = table.row(this).data();
                                $('#trackingtable').DataTable().destroy();
                                tracking(data.id)
                                $('#modalTracking').modal();
                                e.stopPropagation()
                            });
                            // Al hacer click en uno de los botones
                            $('#table tbody').on('click', 'button', function () {
                                var action = this.id;
                                var data = table.row($(this).parents('tr')).data();
                                DepartamentActualString = data.addressedTo
                                ComunicationID = data.id
                                //Click button Entregado
                                if (action == 'entregateB') {
                                    if (data.state == "Concluído" && data.category == "Finalizado") {
                                        listConfirm()
                                        Id = data.id
                                        $('#modalDeliver').modal();

                                    }
                                    if (data.state == "Rechazado" ) {
                                        swal({
                                            title: "Documento Rechazado",
                                            text: `Explicación: ${data.observations}`,
                                            icon: "warning",
                                        });

                                    } 
                                    if (data.state == "Incompleto") {
                                        swal({
                                            title: "Documento Incompleto",
                                            text: `Explicación: ${data.observations}`,
                                            icon: "warning",
                                        });

                                    } 
                                    if (data.state == "Enviado") {
                                        listConfirm()
                                        swal({
                                            title: "Documento en Proceso",
                                            text: "No puede entregar un Documento que está en Proceso",
                                            icon: "warning",
                                            buttons: false,
                                            timer: 3000
                                        });
                                    }
                                }
                                e.stopPropagation()

                            });
                        });

                    }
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

        // List Confirm
        function listConfirm() {
            if (document.getElementById('TypeDocument').value == "Sin Entregar") {
                document.getElementById('TitleDocument').innerHTML = 'Documentos Sin Entregar'
                var table = $('#table').DataTable();
                table.columns([1]).visible(true);
                refreshTable('table', `${url}/Comunication/GetServices`)
            }
            else if (document.getElementById('TypeDocument').value == "Entregado") {
                document.getElementById('TitleDocument').innerHTML = 'Documentos Entregados'
                var table = $('#table').DataTable();
                table.columns([0, 1]).visible(false, false);
                refreshTable('table', `${url}/Comunication/GetEntregate`)
            }
        }

        function getName() {
            axios.get(`${url}/Register/GetName/${localStorage.getItem("User")}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    Nameuser = res.data

                })
        }

        function GetReceived() {
            //Request Get Datatable
            axios.get(`${url}/ComunicationTrackings/Received/${localStorage.getItem("User")}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        document.getElementById("ReceivedLength").innerHTML = res.data.length

                    }
                })
        }

        function openCreate() {
            axios.get(`${url}/Register/GetDepartament/${localStorage.getItem("User")}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.data == "SECCIÓN CORRESPONDENCIA Y ARCHIVO")
                        window.location.replace('./Ccreate.html')
                    else
                        window.location.replace('./Create.html')


                })
        }

        function GetDespacho() {
            axios.get(`${url}/ComunicationTrackings/Despacho/${localStorage.getItem("User")}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        IDLength = res.data.length
                        document.getElementById("DespachoLength").innerHTML = res.data.length

                    }
                })
        }

        //Enviar Documento
        function deliverDocument() {
            if (document.getElementById('Deliver').value == '') {
                swal({
                    title: "Campos Vacíos",
                    text: "Debes llenar los campos para continuar",
                    icon: "warning"
                });
            } else {
                var Date = DateA
                var DateC = `${Day}-${Month}-${DateA.getFullYear()}`
                var State = `Entregado a ${document.getElementById("Deliver").value}`
                var Category = 'Finalización del Proceso'
                var TypeDocument = 'SALIDA'
                var ComunicationTrackingID = 0

                axios.get(`${url}/Comunication/LastComunicationTracking/${ComunicationID}`, {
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
                        var Sender = res.data.sender
                        var Body = res.data.body
                        var Checkout = res.data.checkout
                        var Reference = res.data.reference
                        var Representative = res.data.representative
                        var Name = res.data.name
                        var Identity = res.data.identity
                        var Subject = res.data.subject
                        var NoTrade = res.data.noTrade
                        var Annexed = res.data.annexed
                        var TypeInput = res.data.typeInput
                        var Observations = res.data.observations
                        var ServiceID = res.data.serviceID
                        var Requirements = res.data.requirements
                        var DocumentLocation = res.data.documentLocation
                        var AddressedTo = res.data.addressedTo
                        var Days = res.data.days
                        var CodeDG = res.data.codeDG
                        var SpecificUser = "WW"
                        var Pdf = res.data.pdf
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
                            PDF: "",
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
                                User: localStorage.getItem('User'),
                                SpecificUser: SpecificUser,
                                State: "Concluído",
                                Category: "Concluído",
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
                                    User: localStorage.getItem('User'),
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
                                    AddressedToID: +AddressedToID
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
                                                Observations: res.data.observations,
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
                                                    State: "Entregado",
                                                    Category: Category,
                                                    DocumentLocation: DepartamentActualString,
                                                    AddressedTo: document.getElementById("Deliver").value,
                                                    ComunicationID: +ComunicationID,
                                                    ComunicationTrackingID: +response.data
                                                }).then(function (response) {
                                                    listConfirm()
                                                    swal({
                                                        title: "Entregado ",
                                                        test: "El Documento ha sido entregado ",
                                                        icon: "success",
                                                        buttons: false,
                                                        timer: 2000
                                                    });
                                                    $('#modalDeliver').modal('hide');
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
            }
        }

        //Change TipoDocumento
        document.getElementById('TypeDocument').addEventListener("change", function (event) {
            listConfirm()
        });

        setInterval(() => {
            refreshTable('table', `${url}/Comunication/GetAll`)
            listConfirm()
            GetReceived()
            GetDespacho()
        }, 30000);
        break;
}
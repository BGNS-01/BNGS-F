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

        security2()

        function Get() {
            //Request Get Datatable
            axios.get(`${url}/ComunicationTrackings/GetConcluido/${localStorage.getItem('User')}`, {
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
                                        defaultContent: "<button data-toggle=\"tooltip\" title=\"Historial\" data-placement=\"top\" id=\"output\" class=\"btn btn-dark\"><i class=\"bi bi-card-list\"></i></button><button data-toggle=\"tooltip\" title=\"Entregar\" data-placement=\"top\" id=\"deliver\" class=\"btn btn-success\"><i class=\"bi bi-person-check\"></i></button>"
                                    },
                                    { data: 'no' },
                                    { data: 'codeDG' },
                                    { data: 'checkout' },
                                    { data: 'documentLocation' },
                                    { data: 'user' },
                                    { data: 'subject' },
                                    { data: 'dateC' },
                                    { data: 'typeInput' },
                                    { data: 'name' },
                                    { data: 'identity' },
                                    { data: 'representative' },
                                    { data: 'noTrade' },
                                    { data: 'dateCom' },
                                    { data: 'reference' },
                                    { data: 'annexed' },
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

                            // Al hace click en la fila
                            $('#table tbody').on('click', 'tr', function () {
                                var data = table.row(this).data();
                                window.location.replace(`./View.html?${data.id}`)
                            });

                            // Al hacer click en uno de los botones
                            $('#table tbody').on('click', 'button', function () {
                                var action = this.id;
                                var data = table.row($(this).parents('tr')).data();
                                ComunicationTrackingsID = data.id
                                DepartamentActualString = data.addressedTo
                                ComunicationID = data.comunicationID
                                if (action == 'output') {
                                    $('#trackingtable').DataTable().destroy();
                                    tracking(data.comunicationID)
                                    $('#modalTracking').modal();
                                    e.stopPropagation()
                                }
                                if (action == "deliver") {
                                    $('#modalDeliver').modal();
                                    e.stopPropagation()
                                }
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
                                                    swal({
                                                        title: " Información Enviada",
                                                        icon: "success",
                                                        buttons: false,
                                                        timer: 3000
                                                    });
                                                    refreshTable('table', `${url}/ComunicationTrackings/GetConcluido/${localStorage.getItem('User')}`)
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
        // Enter
        document.getElementById('Deliver').addEventListener("keyup", function (event) {
            if (event.keyCode === 13) {
                event.preventDefault();
                deliverDocument()
            }
        });

        setInterval(() => {
            refreshTable('table', `${url}/ComunicationTrackings/GetConcluido/${localStorage.getItem('User')}`)
            GetReceived()
            GetDespacho()
        }, 30000);

        break;
}
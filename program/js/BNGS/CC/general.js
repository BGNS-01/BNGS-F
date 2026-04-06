function refreshT(tableId, urlData) {
    axios.get(`${urlData}`, {
        responseType: 'json'
    })
        .then(function (res) {
            var json = res.data
            table = $(tableId).dataTable();
            oSettings = table.fnSettings();

            table.fnClearTable(this);

            for (var i = 0; i < json.length; i++) {
                table.oApi._fnAddData(oSettings, json[i]);
            }
            document.getElementById("ReceivedLength").innerHTML = json.length

            oSettings.aiDisplay = oSettings.aiDisplayMaster.slice();
            table.fnDraw();
        });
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

//Listado de Rastreo
function tracking(id) {
    axios.get(`${url}/ComunicationHistory/GetIdList/${id}`, {
        responseType: 'json'
    })
        .then(function (res) {
            if (res.status == 200) {
                document.getElementById('NameR').innerHTML = `Rastreo : ${res.data[0].subject}`
                $('#trackingtable').DataTable({
                    //Agregando datos recibidos a aray data
                    data: res.data,

                    //Columnas de las tablas
                    columns: [
                        { data: 'id', "visible": false },
                        { data: 'documentLocation' },
                        { data: 'state' },
                        { data: 'addressedTo' },
                        { data: 'subject' },
                        { data: 'dateC' },
                        { data: 'user' },

                    ],
                    aLengthMenu: [[05, 10, 25, 50, 100], [05, 10, 25, 50, 100]],
                    "order": [[0, "desc"]],


                    //Cambiando el Lenguaje por defecto a Español
                    language: {
                        "sProcessing": "Procesando...",
                        "sLengthMenu": "Mostrar _MENU_ registros",
                        "sZeroRecords": "No se encontraron resultados",
                        "sEmptyTable": "Ningún dato disponible en esta tabla",
                        "sInfo": "_START_ al _END_ de _TOTAL_ ",
                        "sInfoEmpty": "",
                        "sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
                        "sInfoPostFix": "",
                        "sSearch": "Buscar:",
                        "sUrl": "",
                        "sInfoThousands": ",",
                        "sLoadingRecords": "Cargando...",
                        "oPaginate": {
                            "sFirst": "",
                            "sLast": "",
                            "sNext": ">",
                            "sPrevious": "<"
                        },
                        "oAria": {
                            "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
                            "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                        }
                    }
                })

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

//Convertir DateA a Español
function date() {
    var Diaa = DateA.getDate()
    if (Diaa >= 10) {
        Day = DateA.getDate()
    }
    if (Diaa <= 9) {
        Day = `0${DateA.getDate()}`
    }
    Month = DateA.getMonth() + 1
    if (Month <= 9) {
        Month = `0${Month}`
    }
    else {
        Month = Month
    }
}

function confirmDate(word) {
    if (word.includes("undefined") == true || word == "")
        return `0001-01-01`
    else
        return word
}

//Funcion para agregar el listado a <select>
function List(Id, get) {
    var select = document.getElementById(Id);
    axios.get(`${url}/${get}/GetAll`, {
        responseType: 'json'
    })
        .then(function (res) {
            var data = res.data;
            for (var i = 0; i < data.length; i++) {
                var opt = data[i].name
                var el = document.createElement("option");
                el.textContent = opt;
                el.value = data[i].id;
                el.className = 'List'
                select.appendChild(el);
            }
            $(`#${Id}`).selectpicker('refresh');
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

function addPDF() {
    $('#modalPDF').modal();
}

function PDF() {
    //Read File
    var selectedFile = document.getElementById("output").files;
    if (selectedFile == undefined) {
        return Pdf = ""
    }
    //Check File is not Empty
    if (selectedFile.length > 0) {
        // Select the very first file from list
        var fileToLoad = selectedFile[0];
        // FileReader function for read the file.
        var fileReader = new FileReader();
        var base64 = ''
        // Onload of file read the file content
        fileReader.onload = function (fileLoadedEvent) {
            base64 = fileLoadedEvent.target.result;
            Pdf = base64
            // Print data in console
            return console.log(base64);
        };
        // Convert data to base64
        fileReader.readAsDataURL(fileToLoad);

    }
}

function employedList(departament) {
    var select = document.getElementById("SpecificUser");
    removeOptions(select)
    axios.get(`${url}/Comunication/GetEmployed/${departament}`, {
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
            $(`#SpecificUser`).selectpicker('refresh');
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

function PDFData(id, name) {
    axios.get(`${url}/ComunicationTrackings/GetPDF/${id}/${name}`, {
        responseType: 'json'
    })
        .then(function (res) {
            if (res.status == 200) {
                $('#modalPDF').modal();
                document.getElementById("PDFDIV").hidden = false
                document.getElementById('detailsPDF').src = `data:application/pdf;base64,${res.data}`
                document.getElementById('detailsPDF').name = `Document`
                var linkSource = `data:application/pdf;base64,${res.data}`;
                var downloadLink = document.createElement("a");
                var fileName = `${id}.pdf`;
                downloadLink.href = linkSource;
                downloadLink.download = fileName;
                downloadLink.click();
            }
        })
        .catch(function (error) {
            if (error.response) {
                document.getElementById("PDFDIV").hidden = true
                document.getElementById('detailsPDF').src = ''

                swal({
                    title: "No se ha adjuntado ningún PDF",
                    icon: "warning",
                    buttons: false,
                    timer: 5000
                });
            }
        });
}

function PdfControl(id, name) {
    axios.get(`${url}/ComunicationTrackings/GetPDF/${id}/${name}`, {
        responseType: 'json'
    })
        .then(function (res) {
            if (res.data == "") {
                document.getElementById(id).hidden = true

            } else {
                document.getElementById(id).hidden = false

            }
        })
        .catch(function (error) {
            document.getElementById(id).hidden = true
        });
}

function TypeDocument(data, id) {
    if (data.typeInput == "ENVIOS DEPARTAMENTALES")
        document.getElementById(id).innerHTML = `${data.body}`
    else if (data.typeInput == "DOCUMENTOS OFICIALES")
        axios.get(`${url}/Service/GetDepartament/${data.serviceID}`, {
            responseType: 'json'
        })
            .then(function (service) {
                axios.get(`${url}/Requirement/GetRequirements/${service.data.id}`, {
                    responseType: 'json'
                })
                    .then(function (res) {
                        var ParentElem = "<h4>Requirimientos:</h4>"
                        document.getElementById(id).innerHTML = `
                        <h4>Nombre de la Institución: </h4><label>${data.name}</label><br>
                        <h4>Número de Oficio: </h4><label>${data.noTrade}</label><br>
                        <h4>Fecha del Documento: </h4><label>${data.dateCom}</label><br>
                        <h4>Referencia: </h4><label>${data.reference}</label><br>
                        <h4>Anexos:</h4> <label>${data.annexed}</label><br>
                        <h4>Nombre del Remitente: </h4><label>${data.sender}</label><br>
                        <h4>Servicio: </h4><label>${service.data.name}</label><br>
                        <h4>Requirimientos:</h4><label>Requerimientos no especificados</label><br>
                        `

                        if (res.data.length == 0) {
                            ParentElem = "<h4>Requirimientos:</h4>"
                            ParentElem = ParentElem.concat('', `<h5>No posee</h5>`)

                        } else {
                            var dt = res.data;
                            var requirements = data
                            for (var i = 1; i < 11; i++) {
                                var dt1 = `dt[0].requirement${i}`
                                if (i) requirements = eval(dt1)
                                if (requirements == null || requirements == '') {
                                }
                                else {
                                    if (data.requirements.indexOf(i) != -1) {
                                        ParentElem = ParentElem.concat('', `<h5 style=\"color: green\">${requirements}<h5>`)
                                    }
                                    else {
                                        ParentElem = ParentElem.concat('', `<h5 style=\"color: red\">${requirements}<h5>`)
                                    }
                                }

                            }

                        }
                    })
            })
    else if (data.typeInput == "CONTRIBUYENTE")
        axios.get(`${url}/Service/GetDepartament/${data.serviceID}`, {
            responseType: 'json'
        })
            .then(function (service) {
                axios.get(`${url}/Requirement/GetRequirements/${service.data.id}`, {
                    responseType: 'json'
                })
                    .then(function (res) {
                        var ParentElem = "<h4>Requirimientos:</h4>"
                        document.getElementById(id).innerHTML = `
                                  <h4>Nombre del Contribuyente: </h4><label>${data.name}</label><br>
                                  <h4>Cédula: </h4><label>${data.identity}</label><br>
                                  <h4>Nombre del Representante: </h4><label>${data.representative}</label><br>
                                  <h4>Número de Oficio: </h4><label>${data.noTrade}</label><br>
                                  <h4>Fecha del Documento: </h4><label>${data.dateCom}</label><br>
                                  <h4>Referencia: </h4><label>${data.reference}</label><br>
                                  <h4>Anexos:</h4> <label>${data.annexed}</label><br>
                                  <h4>Nombre del Remitente: </h4><label>${data.sender}</label><br>
                                  <h4>Servicio: </h4><label>${service.data.name}</label><br>
                                  <label>${ParentElem}</label><br>
                                  `

                        if (res.data.length == 0) {
                            ParentElem = "<h4>Requirimientos:</h4>"
                            ParentElem = ParentElem.concat('', `<h5>No posee</h5>`)

                        } else {
                            var dt = res.data;
                            var requirements = data
                            for (var i = 1; i < 11; i++) {
                                var dt1 = `dt[0].requirement${i}`
                                if (i) requirements = eval(dt1)
                                if (requirements == null || requirements == '') {
                                }
                                else {
                                    if (data.requirements.indexOf(i) != -1) {
                                        ParentElem = ParentElem.concat('', `<h5 style=\"color: green\">${requirements}<h5>`)
                                    }
                                    else {
                                        ParentElem = ParentElem.concat('', `<h5 style=\"color: red\">${requirements}<h5>`)
                                    }
                                }

                            }

                        }
                    })
            })
}

function confirmResend(dataId, id) {
    axios.get(`${url}/ComunicationTrackings/Resend/${dataId}`, {
        responseType: 'json'
    })
        .then(function (res) {

            document.getElementById(id).hidden = false
            var GeneralID = document.getElementById(id)
            var OtherUser = document.createElement('div')
            OtherUser.className = "media pt-3"
            OtherUser.id = 'OtherUser' + res.id
            var imgOtherUser = document.createElement('img')
            imgOtherUser.id = ""
            imgOtherUser.className = "mr-4 rounded-circle"
            imgOtherUser.style = "width:5%;"

            axios.get(`${url}/Employed/GetPdfByUser/${res.data.user}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    imgOtherUser.src = `${res.data}`
                })
                .catch(function (error) {
                    imgOtherUser.src = ``
                });

            var divOtherUser = document.createElement('div')
            divOtherUser.className = "media-body"
            var h5OtherUser = document.createElement('h5')
            h5OtherUser.className = "text-primary"
            h5OtherUser.innerHTML = `${res.data.user} - ${res.data.documentLocation}`
            var DateData = document.createElement('p')
            DateData.className = "mb-0"
            DateData.innerHTML = `${res.data.dateC.substring(0, 10)}`
            GeneralID.appendChild(OtherUser)
            OtherUser.appendChild(imgOtherUser)
            OtherUser.appendChild(divOtherUser)
            divOtherUser.appendChild(h5OtherUser)
            divOtherUser.appendChild(DateData)


            var OtherHeader = document.createElement('div')
            OtherHeader.className = "media mb-4 mt-5"
            OtherHeader.id = 'OtherHeader' + res.id
            var div = document.createElement('div')
            div.className = "media-body"
            var span = document.createElement('span')
            span.className = "pull-right"
            span.innerHTML = `${res.data.dateC.substring(10, res.data.dateC.length)}`
            var h5 = document.createElement('h5')
            h5.className = "my-1 text-primary"
            h5.innerHTML = `${res.data.subject}`
            var CCData = document.createElement('p')
            axios.get(`${url}/Comunication/GetData/${res.data.comunicationID}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    CCData.innerHTML = `To: ${res.data.addressedTo}`
                })
            GeneralID.appendChild(OtherHeader)
            OtherHeader.appendChild(div)
            div.appendChild(span)
            div.appendChild(h5)
            div.appendChild(CCData)


            var OtherBody = document.createElement('div')
            OtherBody.className = "read-content-body"
            OtherBody.id = 'OtherBody' + res.id
            var bodyData = document.createElement('p')
            bodyData.id = "bodyData" + res.data.id
            var NameData = document.createElement('h5')
            NameData.className = "pt-3"
            NameData.innerHTML = res.data.name
            var observationsData = document.createElement('p')
            observationsData.innerHTML = `Observación - ${res.data.observations}`
            var PDFDIV = document.createElement('div')
            PDFDIV.className = "read-content-attachment"
            var h6 = document.createElement('h6')
            h6.innerHTML = "Archivos Enviados"
            var i = document.createElement('i')
            i.className = "fa fa-download mb-2"
            var div1 = document.createElement('div')
            div1.className = "row attachment"
            var div2 = document.createElement('div')
            div2.className = "custom-file"
            var button = document.createElement('button')
            button.className = "btn btn-danger"
            button.id = res.data.id
            button.name = res.data.addressedToID
            button.onclick = function () {
                PDFData(res.data.id, res.data.addressedToID)
            }
            button.style = "width:4%;"
            var img = document.createElement('img')
            img.src = "/images/PDF.png"
            img.style = "width:50%;"
            var hr = document.createElement('hr')

            OtherBody.appendChild(bodyData)
            OtherBody.appendChild(NameData)
            OtherBody.appendChild(observationsData)
            OtherBody.appendChild(PDFDIV)
            PDFDIV.appendChild(h6)
            h6.appendChild(i)
            PDFDIV.appendChild(div1)
            div1.appendChild(div2)
            div2.appendChild(button)
            button.appendChild(img)
            PDFDIV.appendChild(hr)
            GeneralID.appendChild(OtherBody)
            TypeDocument(res.data, bodyData.id)


            if (res.data.comunicationTrackingsID == 0 || res.data.comunicationTrackingsID == null) {
                PdfControl(res.data.id, res.data.addressedToID)
            }
            else {
                PdfControl(res.data.id, res.data.addressedToID)
                var OtheDiv = document.createElement('div')
                OtheDiv.id = "GeneralID" + res.data.comunicationTrackingsID
                GeneralID.insertBefore(OtheDiv, OtherUser)
                confirmResend(res.data.comunicationTrackingsID, OtheDiv.id)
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

function getName() {
    axios.get(`${url}/Register/GetName/${localStorage.getItem("User")}`, {
        responseType: 'json'
    })
        .then(function (res) {
            Nameuser = res.data

        })
}


function changedSelected(values) {
    $.each(values.split(","), function (i, e) {
        $("#Departament option[value='" + e + "']").prop("selected", true);
    });
}

function resend() {
    document.getElementById('PDFDIVSEND').hidden = false
    document.getElementById('DataDiv').hidden = false
    document.getElementById("BodyDIV").hidden = false
    document.getElementById("DepartamentoDIV").hidden = false
    document.getElementById("EmployedDIV").hidden = true
    document.getElementById("Body").value = ""
    document.getElementById("Departament").value = ""
    document.getElementById("SpecificUser").value = ""
    document.getElementById("ObservationsDIV").hidden = true
    document.getElementById("save").hidden = false
    changedSelected(SendDepartamentString.toString())
    $("#Departament option[value='" + DepartamentActual + "']").prop("selected", false);
    $("#Departament option[value='" + SendDepartament + "']").prop("selected", true);
    document.getElementById("save").name = "resend"
    $('#Departament').selectpicker('refresh');
    if (DepartamentActual == 1)
        document.getElementById("CodeDGDIV").hidden = false
    else
        document.getElementById("CodeDGDIV").hidden = true

}

function answer() {
    document.getElementById('PDFDIVSEND').hidden = false
    document.getElementById('DataDiv').hidden = false
    document.getElementById("BodyDIV").hidden = false
    document.getElementById("ObservationsDIV").hidden = true
    document.getElementById("EmployedDIV").hidden = true
    document.getElementById("DepartamentoDIV").hidden = false
    document.getElementById("Body").value = ""
    document.getElementById("Departament").value = ""
    document.getElementById("SpecificUser").value = ""
    document.getElementById("save").hidden = false
    document.getElementById("save").name = "answer"
    document.getElementById("Departament").value = SendDepartament
    $('#Departament').selectpicker('refresh');
    if (DepartamentActual == 1)
        document.getElementById("CodeDGDIV").hidden = false
    else
        document.getElementById("CodeDGDIV").hidden = true
}

function asign() {
    document.getElementById('DataDiv').hidden = false
    document.getElementById('PDFDIVSEND').hidden = true
    document.getElementById("BodyDIV").hidden = true
    document.getElementById("DepartamentoDIV").hidden = true
    document.getElementById("EmployedDIV").hidden = true
    document.getElementById("Body").value = ""
    document.getElementById("Departament").value = ""
    document.getElementById("SpecificUser").value = ""
    document.getElementById("ObservationsDIV").hidden = false
    document.getElementById("save").hidden = false
    document.getElementById("Departament").value = DepartamentActual
    document.getElementById("save").name = "asign"
    $('#Departament').selectpicker('refresh');
    employedList(DepartamentActual)
    $('#SpecificUser').selectpicker('refresh');
    document.getElementById("EmployedDIV").hidden = false
    if (DepartamentActual == 1)
        document.getElementById("CodeDGDIV").hidden = false
    else
        document.getElementById("CodeDGDIV").hidden = true
}

//Cargar el Valor de la Photo
var pdfLoad = function (event, id) {
    var pdf = document.getElementById(id);
    pdf.src = URL.createObjectURL(event.target.files[0]);
    document.getElementById('l2').src = pdf.src
};

function confirm(TypeInput, Name, Identity, Representative, NoTrade, No, Date, DateC, DateComunication, DateCom, DateFinalization, DateF, Subject, Annexed, Reference, Sender, Body, Observations, SpecificUser, State, Category, TypeDocument, DocumentLocation, Requirements, CodeDG, ServiceID, Pdf, DepartamentID, AddressedToID, ComunicationID, Checkout, User, ComunicationTrackingsID, AddressedTo, comunicationTrackingsID) {
    if (State == 'Enviado') {
        axios.put(`${url}/ComunicationTrackings/Put/${ComunicationTrackingsID}`, {
            ID: ComunicationTrackingsID,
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
            Annexed: Annexed,
            Reference: Reference,
            Sender: Sender,
            PDF: Pdf,
            Body: Body,
            Observations: Observations,
            User: User,
            SpecificUser: SpecificUser,
            State: 'Recibido',
            Category: "En Proceso",
            TypeDocument: TypeDocument,
            DocumentLocation: DocumentLocation,
            AddressedTo: AddressedTo,
            AddressedToID: +AddressedToID,
            Requirements: Requirements,
            Checkout: Checkout,
            CodeDG: CodeDG,
            ServiceID: ServiceID,
            DepartamentID: DepartamentID,
            ComunicationID: +ComunicationID,
            AddressedToID: +AddressedToID,
            ComunicationTrackingsID: +comunicationTrackingsID
        }).then(function (response) {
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
                Annexed: Annexed,
                Reference: Reference,
                Sender: Sender,
                PDF: Pdf,
                Body: Body,
                Observations: Observations,
                User: localStorage.getItem('User'),
                SpecificUser: SpecificUser,
                State: 'Recibido',
                Category: "En Proceso",
                TypeDocument: TypeDocument,
                DocumentLocation: "",
                AddressedTo: "ESPERA DE ASIGNACIÓN",
                AddressedToID: +AddressedToID,
                Requirements: Requirements,
                Checkout: Checkout,
                CodeDG: CodeDG,
                ServiceID: ServiceID,
                DepartamentID: DepartamentID,
                ComunicationID: +ComunicationID,
                AddressedToID: +AddressedToID,
            }).then(function (response) {
                axios.post(`${url}/ComunicationHistory/Post`, {
                    Date: Date,
                    DateC: DateC,
                    Subject: Subject,
                    User: localStorage.getItem('User'),
                    SpecificUser: SpecificUser,
                    State: 'Recibido',
                    Category: "En Proceso",
                    DocumentLocation: AddressedTo,
                    AddressedTo: "ESPERA DE ASIGNACIÓN",
                    ComunicationID: +ComunicationID,
                    ComunicationTrackingID: +response.data
                }).then(function (response) {
                    axios.put(`${url}/Comunication/State/${ComunicationID}/Recibido/${localStorage.getItem('User')}`, {
                    }).then(function (response) {
                        window.location.replace(`./SendData.html?${data.id}`)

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
    } else {
        window.location.replace(`./SendData.html?${data.id}`)
    }
}
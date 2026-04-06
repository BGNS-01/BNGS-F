switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            //Variables Generales
            var DateA = new Date()
            var Day = ''
            var Month = ''
            var Requirements = ''
            var AddressedTo = ''
            var Pdf
            var TrackingsID = 0

            //Variables de Edición
            var EId = ''
            var EServices = ''
            introduction()

            //Listado General
            function Get() {
                  //Request Get Datatable
                  axios.get(`${url}/ComunicationTrackings/Received/${localStorage.getItem("User")}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              document.getElementById("ReceivedLength").innerHTML = res.data.length
                              /*  var table = $('#table').DataTable({
                                     //Agregando datos recibidos a aray data
                                     data: res.data,
 
                                     //Columnas de las tablas
                                     columns: [
                                           { data: 'id', "visible": false },
                                           {
                                                 data: null,
                                                 className: "center",
                                                 defaultContent: "<div style=\"text-align: center\"><button data-toggle=\"tooltip\" title=\"edition\"  data-placement=\"top\" id=\"update\"  class=\"btn btn-outline-primary\"> <i class=\"bi bi-pen-fill\"></i></button><button data-toggle=\"tooltip\" title=\"Imprimir \" data-placement=\"top\" id=\"print\" class=\"btn btn-outline-danger\"><i class=\"fa fa-print\"></i></button><button data-toggle=\"tooltip\" title=\"Detalles\" data-placement=\"top\" id=\"details\" class=\"btn btn-outline-success\">Detalles</button></div>"
                                           },
                                           { data: 'typeInput' },
                                           { data: 'no' },
                                           { data: 'name' },
                                           { data: 'identity' },
                                           { data: 'dateF' },
                                           { data: 'subject' },
                                           { data: 'addressedTo' },
                                           { data: 'observations' },
                                           { data: 'state' }
 
                                     ],
                                     "order": [[0, "desc"]],
                                     aLengthMenu: [[05, 10, 25, 50, 100], [05, 10, 25, 50, 100]],
 
                                     //Cambiando el Lenguaje por defecto a Español
                                     language: {
                                           "sProcessing": "Procesando...",
                                           "sLengthMenu": "Mostrar _MENU_ registros",
                                           "sZeroRecords": "No se encontraron resultados",
                                           "sEmptyTable": "Ningún dato disponible en esta tabla",
                                           "sInfo": "Mostrando registros del _START_ al _END_ de un total de _TOTAL_ registros",
                                           "sInfoEmpty": "Mostrando registros del 0 al 0 de un total de 0 registros",
                                           "sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
                                           "sInfoPostFix": "",
                                           "sSearch": "Buscar:",
                                           "sUrl": "",
                                           "sInfoThousands": ",",
                                           "sLoadingRecords": "Cargando...",
                                           "oPaginate": {
                                                 "sFirst": "Primero",
                                                 "sLast": "Último",
                                                 "sNext": "Siguiente",
                                                 "sPrevious": "Anterior"
                                           },
                                           "oAria": {
                                                 "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
                                                 "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                                           }
                                     }
                               })
                               // Rastreo al presionar la fila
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
 
                                     if (action == 'details') {
 
                                           // Modal de Detalles
                                           $('#modalDetails').modal();
 
                                           //Requirements
                                           axios.get(`${url}/Requirement/GetRequirements/${data.serviceID}`, {
                                                 responseType: 'json'
                                           })
                                                 .then(function (res) {
                                                       var ParentElem = document.getElementById('ParentElemVisu')
                                                       var dt = res.data;
                                                       var requirements = data
                                                       $('.label1').remove();
                                                       $('.checkbox').remove();
                                                       $('.br').remove();
                                                       $('#div').remove();
                                                       $('#button').remove();
                                                       for (var i = 1; i < 11; i++) {
                                                             var dt1 = `dt[0].requirement${i}`
                                                             if (i) requirements = eval(dt1)
                                                             if (requirements == null || requirements == '') {
                                                             }
                                                             else {
                                                                   var label = document.createElement('label')
                                                                   label.innerHTML = requirements
                                                                   label.className = 'label1'
                                                                   var br = document.createElement('br')
                                                                   br.className = 'br'
                                                                   ParentElem.appendChild(label)
                                                                   ParentElem.appendChild(br)
 
                                                                   if (data.requirements.indexOf(i) != -1) {
                                                                         label.style.color = 'green'
                                                                   }
                                                                   else {
                                                                         label.style.color = 'red'
                                                                   }
                                                             }
 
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
 
                                           //PDF
                                           axios.get(`${url}/ComunicationTrackings/GetPDF/${data.id}/37`, {
                                                 responseType: 'json'
                                           })
                                                 .then(function (res) {
                                                       if (res.status == 200) {
                                                             document.getElementById('detailsPDF').src = `data:application/pdf;base64,${res.data}`
                                                             document.getElementById('detailsPDF').name = `Document`
                                                             document.getElementById('pdfDownload').href = `data:application/pdf;base64,${res.data}`
                                                             document.getElementById('pdfDownload').download = `${data.id}`
                                                       }
                                                 })
                                                 .catch(function (error) {
                                                       if (error.response) {
                                                             swal({
                                                                   title: "No se ha adjuntado ningún PDF",
                                                                   icon: "warning",
                                                                   buttons: false,
                                                                   timer: 5000
                                                             });
                                                             document.getElementById('detailsPDF').src = ''
                                                             document.getElementById('pdfDownload').href = ''
                                                       }
                                                 });
                                           e.stopPropagation()
                                     }
 
                                     else if (action == 'update') {
                                           refreshTable('table', `${url}/Comunication/GetDate/${DateA.getFullYear()}-${Month}-${Day}`)
                                           if (data.typeInput == "ENVIOS DEPARTAMENTALES") {
                                                 swal({
                                                       title: "No se puede editar estos datos",
                                                       icon: "warning",
                                                       buttons: false,
                                                       timer: 5000
                                                 });
 
                                           } else {
                                                 axios.get(`${url}/ComunicationTrackings/GetIdList/${data.no}`, {
                                                       responseType: 'json'
                                                 })
                                                       .then(function (res) {
                                                             if (res.data.length >= 2) {
                                                                   swal({
                                                                         title: "Proceso de Documentación Visto",
                                                                         text: "No puede realizar cambios al documento",
                                                                         icon: "warning"
                                                                   });
                                                             } else {
                                                                   EId = data.id
                                                                   EServices = data.serviceID
                                                                   document.getElementById('DateCom').value = data.dateCom
                                                                   document.getElementById('Representative').value = data.representative
                                                                   document.getElementById('Reference').value = data.reference
                                                                   document.getElementById('Sender').value = data.sender
                                                                   document.getElementById('Name').value = data.name
                                                                   document.getElementById('Identity').value = data.identity
                                                                   document.getElementById('Subject').value = data.subject
                                                                   document.getElementById('NoTrade').value = data.noTrade
                                                                   document.getElementById('Annexed').value = data.annexed
                                                                   document.getElementById('TypeInput').value = data.typeInput
                                                                   document.getElementById('Observations').value = data.observations
                                                                   document.getElementById('Body').value = data.body
                                                                   document.getElementById('No').value = data.no
                                                                   document.getElementById('Services').value = data.serviceID
                                                                   document.getElementById("Departament").value = data.addressedToID
                                                                   document.getElementById('Type').hidden = false
                                                                   Requirements = data.requirements
                                                                   hiddenClass()
                                                                   if (document.getElementById('Services').value == "25") {
                                                                         document.getElementById('De').hidden = false
                                                                   }
                                                                   $('#Departament').selectpicker('refresh');
                                                                   $('#Services').selectpicker('refresh');
                                                                   $('#TypeInput').selectpicker('refresh');
                                                                   axios.get(`${url}/ComunicationTrackings/GetPDF/${data.id}/37`, {
                                                                         responseType: 'json'
                                                                   })
                                                                         .then(function (res) {
                                                                               if (res.status == 200) {
                                                                                     document.getElementById('l2').src = `data:application/pdf;base64,${res.data}`
                                                                                     document.getElementById('output').src = `data:application/pdf;base64,${res.data}`
                                                                               }
                                                                         })
                                                                         .catch(function (error) {
                                                                               if (error.response) {
                                                                                     swal({
                                                                                           title: "No se ha adjuntado ningún PDF",
                                                                                           icon: "warning",
                                                                                           buttons: false,
                                                                                           timer: 5000
                                                                                     });
                                                                               }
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
                                           e.stopPropagation()
                                     }
 
                                     else if (action == 'print') {
                                           var doc = new jsPDF("p", "mm", [79.5, 83]);
 
                                           doc.setFont("Times-Roman");
                                           doc.setFontSize(9);
                                           var path = document.getElementById('IMAGEEXAMPLE')
                                           path = uniquePhoto(path)
                                           doc.text(27, 7, 'COMPROBANTE')
 
                                           doc.setFontType('bold')
                                           doc.text(29, 16, 'Fecha y Hora')
                                           doc.text(5, 30, 'Número:')
                                           doc.text(5, 35, 'Nombre:')
                                           doc.text(5, 40, 'Posible entrega:')
 
                                           doc.setFontType('normal')
                                           doc.setFontSize(6);
                                           doc.text(19, 35, '' + data.name)
                                           doc.setFontSize(9);
                                           doc.text(19, 30, '' + data.no)
                                           doc.text(24, 20, data.dateC)
                                           doc.text(27, 40, '' + data.dateF)
                                           doc.setFontSize(7);
 
                                           doc.text(10, 55, 'COMPROBANTE DE ENTREGA. *CONSERVARLO*')
                                           doc.addImage(path, 'JPEG', 29, 55.5, 40, 15);
                                           doc.setFontSize(5);
                                           doc.setFontType("italic");
                                           doc.text(22, 72, ' C/Pedro Henriquez  Ureña Esq. Pedro A. Lluberes.')
                                           doc.text(29, 74, 'Tel: 809-686-5959 Ext: 276')
 
                                           //CUADRADO EXTERNO 
                                           doc.rect(2, 2, 76, 80);
                                           doc.line(3, 50, 75, 50);
                                           doc.save(`Comprobante ${data.name}.pdf`);
                                           e.stopPropagation()
                                     }
                               }); */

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

            //Inicio
            function introduction() {
                  List('Services', "Service")
                  List('Departament', "Departament")
                  getLast()
                  date()
                  document.getElementById('De').hidden = true
                  document.getElementById('Type').hidden = true
                  security2()
            }

            //create Post - Correspondencia
            function create() {
                  var No = +document.getElementById('No').value
                  var Date = `${DateA.getFullYear()}-${Month}-${Day}`
                  var DateC = `${Day}-${Month}-${DateA.getFullYear()}`
                  var DateComunication = confirmDate(document.getElementById('DateCom').value)
                  var DateFinalization = Date
                  var DateF = DateFinalization
                  var elem = DateComunication.split('-')
                  year = elem[0]
                  mes = elem[1]
                  dia = elem[2]
                  var DateCom = `${dia}-${mes}-${year}`
                  var Representative = document.getElementById('Representative').value
                  var Sender = document.getElementById('Sender').value
                  var Body = document.getElementById('Body').value
                  var text = document.forms[0].Body.value;
                  Body = text.replace(/\r?\n/g, '<br />');
                  var Reference = document.getElementById("Reference").value
                  var Name = document.getElementById('Name').value
                  var Identity = document.getElementById('Identity').value
                  var Subject = document.getElementById('Subject').value
                  var NoTrade = document.getElementById('NoTrade').value
                  var Annexed = document.getElementById('Annexed').value
                  var TypeInput = document.getElementById('TypeInput').value
                  var Observations = document.getElementById('Observations').value
                  var ServiceID = +document.getElementById('Services').value
                  Requirements = Requirements.toString()
                  var User = localStorage.getItem('User')
                  var State = 'Enviado'
                  var Category = 'Finalizado'
                  var TypeDocument = 'ENTRADA'
                  var DocumentLocation = 'DIRECCIÓN GENERAL'
                  var Days = 0
                  var CodeDG = ""
                  var SpecificUser = document.getElementById('SpecificUser').value
                  if (SpecificUser == "") {
                        SpecificUser = "WW"
                  }
                  var DepartamentID = 1
                  var AddressedToID = 0
                  Pdf = PDF()
                  waiting()
                  axios.get(`${url}/Service/GetDepartament/${+document.getElementById('Services').value}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              Days = res.data.days
                              AddressedToID = 1
                              AddressedTo = "DIRECCIÓN GENERAL";
                              switch (true) {
                                    case TypeInput == "DOCUMENTOS OFICIALES" || TypeInput == "CONTRIBUYENTE":
                                          if (No == '' || Name == '' || TypeInput == '' || ServiceID == '' || Subject == "")
                                                swal({
                                                      title: "Valor Nulo",
                                                      text: "Los * señalados son campos obligatorios",
                                                      icon: "warning",
                                                });

                                          if (document.getElementById("Departament").value != "") {
                                                AddressedTo = $("#Departament option:selected").append(",").text();
                                                DocumentLocation = AddressedTo
                                                DepartamentID = +document.getElementById("Departament").value
                                                AddressedToID = +document.getElementById("Departament").value
                                                sendCreate(Days, TypeInput, Name, Identity, Representative, NoTrade, No, Date, DateC, DateComunication, DateCom, DateFinalization, DateF, Subject, Annexed, Reference, Sender, Body, Observations, User, SpecificUser, State, Category, TypeDocument, DocumentLocation, AddressedTo, Requirements, CodeDG, ServiceID, Pdf, DepartamentID, AddressedToID)

                                          }
                                          else
                                                sendCreate(Days, TypeInput, Name, Identity, Representative, NoTrade, No, Date, DateC, DateComunication, DateCom, DateFinalization, DateF, Subject, Annexed, Reference, Sender, Body, Observations, User, SpecificUser, State, Category, TypeDocument, DocumentLocation, AddressedTo, Requirements, CodeDG, ServiceID, Pdf, DepartamentID, AddressedToID)
                                          break;
                                    case DateComunication > Date:
                                          swal({
                                                title: "La Fecha Ingresada no es valida",
                                                text: "La Fecha Ingresada es mayor a la Fecha Actualidad",
                                                icon: "warning",
                                                buttons: false,
                                                timer: 3000
                                          });

                                          break;
                              }
                        })
                        .catch(function (error) {
                              if (TypeInput == 'ENVIOS DEPARTAMENTALES') {
                                    Days = -1
                                    AddressedTo = $("#Departament option:selected").append(",").text();
                                    DocumentLocation = AddressedTo
                                    DepartamentID = +document.getElementById("Departament").value
                                    AddressedToID = +document.getElementById("Departament").value
                                    if (TypeInput == '' || Body == '' || DepartamentID == "" || AddressedTo == "")
                                          swal({
                                                title: "Valor Nulo",
                                                text: "Los * señalados son campos obligatorios",
                                                icon: "warning",
                                          });
                                    else
                                          sendCreate(Days, TypeInput, Name, Identity, Representative, NoTrade, 0, Date, DateC, DateComunication, DateCom, DateFinalization, DateF, Subject, Annexed, Reference, Sender, Body, Observations, User, SpecificUser, State, Category, TypeDocument, DocumentLocation, AddressedTo, Requirements, CodeDG, ServiceID, Pdf, DepartamentID, AddressedToID)
                              }
                              else {
                                    switch (true) {
                                          case TypeInput == "DOCUMENTOS OFICIALES" || TypeInput == "CONTRIBUYENTE":
                                                SpecificUser = 'DG'
                                                if (No == '' || Name == '' || TypeInput == '' || ServiceID == '' || Subject == "" || DepartamentID == "" || AddressedTo == "")
                                                      swal({
                                                            title: "Valor Nulo",
                                                            text: "Los * señalados son campos obligatorios",
                                                            icon: "warning",
                                                      });
                                                else
                                                      sendCreate(Days, TypeInput, Name, Identity, Representative, NoTrade, No, Date, DateC, DateComunication, DateCom, DateFinalization, DateF, Subject, Annexed, Reference, Sender, Body, Observations, User, SpecificUser, State, Category, TypeDocument, DocumentLocation, AddressedTo, Requirements, CodeDG, ServiceID, Pdf, DepartamentID, AddressedToID)
                                                break;
                                          case DateComunication > Date:
                                                swal({
                                                      title: "La Fecha Ingresada no es valida",
                                                      text: "La Fecha Ingresada es mayor a la Fecha Actualidad",
                                                      icon: "warning",
                                                      buttons: false,
                                                      timer: 3000
                                                });

                                                break;
                                    }
                              }
                        })
            }

            function sendCreate(Days, TypeInput, Name, Identity, Representative, NoTrade, No, Date, DateC, DateComunication, DateCom, DateFinalization, DateF, Subject, Annexed, Reference, Sender, Body, Observations, User, SpecificUser, State, Category, TypeDocument, DocumentLocation, AddressedTo, Requirements, CodeDG, ServiceID, Pdf, DepartamentID, AddressedToID) {
                  axios.get(`${url}/Comunication/GetNo/${+No}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              swal({
                                    title: "No. Correspondencia Existente",
                                    text: "No. Correspondencia ingreesado ya existe en el sistema     ",
                                    icon: "warning",
                              });
                              createPost()
                        })
                        .catch(function (error) {
                              createPost()
                              function createPost() {
                                    axios.post(`${url}/Comunication/Post/${Days}`, {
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
                                          Body: Body,
                                          Observations: Observations,
                                          User: User,
                                          SpecificUser: SpecificUser,
                                          State: State,
                                          Category: Category,
                                          TypeDocument: TypeDocument,
                                          DocumentLocation: 'SECCIÓN CORRESPONDENCIA Y ARCHIVO',
                                          AddressedTo: AddressedTo,
                                          AddressedToID: +AddressedToID,
                                          Requirements: Requirements,
                                          Checkout: '',
                                          CodeDG: CodeDG,
                                          PDF: Pdf,
                                          DepartamentID: DepartamentID,
                                          ServiceID: +ServiceID
                                    }).then(function (res) {
                                          var ComunicationID = res.data.id
                                          DateFinalization = res.data.dateFinalization
                                          DateF = res.data.dateF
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
                                                User: User,
                                                SpecificUser: SpecificUser,
                                                State: State,
                                                Category: Category,
                                                TypeDocument: TypeDocument,
                                                DocumentLocation: 'SECCIÓN CORRESPONDENCIA Y ARCHIVO',
                                                AddressedTo: AddressedTo,
                                                Requirements: Requirements,
                                                Checkout: '',
                                                CodeDG: CodeDG,
                                                PDF: '',
                                                ServiceID: +ServiceID,
                                                DepartamentID: DepartamentID,
                                                ComunicationID: +ComunicationID,
                                                AddressedToID: +AddressedToID,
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
                                                      User: User,
                                                      SpecificUser: SpecificUser,
                                                      State: State,
                                                      Category: Category,
                                                      TypeDocument: TypeDocument,
                                                      DocumentLocation: 'SECCIÓN CORRESPONDENCIA Y ARCHIVO',
                                                      AddressedTo: AddressedTo,
                                                      Requirements: Requirements,
                                                      Checkout: '',
                                                      CodeDG: CodeDG,
                                                      PDF: Pdf,
                                                      ServiceID: +ServiceID,
                                                      DepartamentID: DepartamentID,
                                                      ComunicationID: +ComunicationID,
                                                      AddressedToID: +AddressedToID
                                                }).then(function (response) {
                                                      TrackingsID = response.data
                                                      if (TrackingsID == 0) TrackingsID = No
                                                      axios.post(`${url}/ComunicationHistory/Post`, {
                                                            Date: Date,
                                                            DateC: DateC,
                                                            Subject: Subject,
                                                            User: User,
                                                            SpecificUser: SpecificUser,
                                                            State: State,
                                                            Category: Category,
                                                            DocumentLocation: 'SECCIÓN CORRESPONDENCIA Y ARCHIVO',
                                                            AddressedTo: AddressedTo,
                                                            ComunicationID: +ComunicationID,
                                                      }).then(function (response) {
                                                            CreatePDF()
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
                        });

            }

            // General
            function requirements(Id) {
                  document.getElementById('De').hidden = true
                  $('#modalRequirements').modal();
                  var ParentElem = document.getElementById('ParentElem')
                  axios.get(`${url}/Requirement/GetRequirements/${document.getElementById(Id).value}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              var data = res.data;
                              var requirements = res.data;
                              $('.label1').remove();
                              $('.checkbox').remove();
                              $('.br').remove();
                              $('#div').remove();
                              $('#button').remove();
                              for (var i = 1; i < 11; i++) {
                                    var dt = `data[0].requirement${i}`
                                    if (i) requirements = eval(dt)
                                    if (requirements == null || requirements == '') {
                                    }
                                    else {
                                          var label = document.createElement('label')
                                          label.innerHTML = requirements
                                          label.className = 'label1'
                                          var x = document.createElement("input")
                                          x.className = 'checkbox'
                                          x.name = 'checkbox'
                                          x.type = 'checkbox'
                                          x.value = i
                                          var br = document.createElement('br')
                                          br.className = 'br'
                                          ParentElem.appendChild(x)
                                          ParentElem.appendChild(label)
                                          ParentElem.appendChild(br)

                                          if (+document.getElementById('Services').value == EServices) {
                                                if (Requirements.indexOf(i) != -1) {
                                                      x.checked = true
                                                }
                                          }
                                    }

                              }
                              var div = document.createElement('div')
                              div.className = 'text-right pt-3'
                              div.id = 'div'
                              var button = document.createElement('button')
                              button.id = 'button'
                              button.className = 'btn btn-primary'
                              button.textContent = 'Guardar'
                              button.align = 'rigth'
                              button.onclick = function () {
                                    Requirements = checkbox('checkbox')
                                    $('#modalRequirements').modal('hide');
                              }
                              ParentElem.appendChild(div)
                              div.appendChild(button)
                              Requirements = Requirements.toString()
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

            // clean los Campos
            function clean() {
                  removeOp(document.getElementById('Departament'))
                  EId = 0
                  EServices = 0
                  refreshTable('table', `${url}/Comunication/GetDate/${DateA.getFullYear()}-${Month}-${Day}`)
                  document.getElementById('De').hidden = true
                  document.getElementById('Type').hidden = true
                  $('input[type="text"]').val('');
                  $('input[type="date"]').val('');
                  $('input[type="number"]').val('');
                  $('textarea').val('');
                  $('select').val('');
                  $('#Services').selectpicker('refresh');
                  $('#Departament').val('');
                  List('Departament', "Departament")
                  $('#Departament').selectpicker('refresh');
                  $('#TypeInput').selectpicker('refresh');
                  document.getElementById('l2').src = ''
                  getLast()
                  document.getElementById('output').src = ''
                  document.getElementById("output").files = ''
            }

            //Saber el Valor de RadioButton 
            function checkbox(name) {
                  const checkboxes = document.querySelectorAll(`input[name="${name}"]:checked`);
                  let values = [];
                  checkboxes.forEach((checkbox) => {
                        values.push(checkbox.value);
                  });
                  return values;
            }

            //Ultimo valor
            function getLast() {
                  axios.get(`${url}/Comunication/GetLast`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              document.getElementById('No').value = res.data + 1
                        })
                        .catch(function (error) {
                              document.getElementById('No').value = 1
                        });
            }

            function hiddenClass() {
                  document.getElementById("EmployedDIV").hidden = true
                  document.getElementById('Type').hidden = false
                  document.getElementById("TypeDIV").className = "form-group col-md-6"
                  document.getElementById("NameDI").className = "form-group col-md-4"
                  document.getElementById("SubjectDIV").className = "form-group col-md-4"
                  document.getElementById("ObservationsDIV").className = "form-group col-md-4"
                  document.getElementById("DepartamentoDIV").hidden = true
                  document.getElementById("BodyDIV").hidden = true
                  document.getElementById("NoDIV").hidden = false
                  document.getElementById("NoTradeDIV").hidden = false
                  document.getElementById("DateComDIV").hidden = false
                  document.getElementById("ReferenceDIV").hidden = false
                  document.getElementById("AnexoDIV").hidden = false
                  document.getElementById("SenderDIV").hidden = false
                  document.getElementById("ServicesID").hidden = false
                  document.getElementById("De").hidden = true

                  if (document.getElementById('TypeInput').value == "DOCUMENTOS OFICIALES") {
                        document.getElementById("NameDiv").innerHTML = "Nombre de la Institución"
                        document.getElementById("IdentityDIV").hidden = true
                        document.getElementById("NameDI").hidden = false
                        document.getElementById("RepresentativeDIV").hidden = true
                  }
                  else if (document.getElementById('TypeInput').value == "CONTRIBUYENTE") {
                        document.getElementById("NameDiv").innerHTML = "Nombre del Contribuyente"
                        document.getElementById("IdentityDIV").hidden = false
                        document.getElementById("NameDI").hidden = false
                        document.getElementById("RepresentativeDIV").hidden = false
                  }
                  else if (document.getElementById('TypeInput').value == "ENVIOS DEPARTAMENTALES") {
                        document.getElementById("De").hidden = false
                        document.getElementById("NameDiv").hidden = true
                        document.getElementById("DepartamentoDIV").hidden = false
                        document.getElementById("NameDiv").innerHTML = "Nombre del Encargado"
                        document.getElementById("TypeDIV").className = "form-group col-md-12"
                        document.getElementById("NameDI").hidden = true
                        document.getElementById("NameDI").className = "form-group col-md-6"
                        document.getElementById("SubjectDIV").className = "form-group col-md-12"
                        document.getElementById("BodyDIV").className = "form-group col-md-12"
                        document.getElementById("BodyDIV").hidden = false
                        document.getElementById("ObservationsDIV").className = "form-group col-md-12"
                        document.getElementById("IdentityDIV").hidden = true
                        document.getElementById("RepresentativeDIV").hidden = true
                        document.getElementById("NoDIV").hidden = true
                        document.getElementById("NoTradeDIV").hidden = true
                        document.getElementById("DateComDIV").hidden = true
                        document.getElementById("ReferenceDIV").hidden = true
                        document.getElementById("AnexoDIV").hidden = true
                        document.getElementById("SenderDIV").hidden = true
                        document.getElementById("ServicesID").hidden = true
                  }

            }

            function CreatePDF() {
                  axios.get(`${url}/ComunicationTrackings/Resend/${TrackingsID}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              var data = res.data
                              if (data == "") {
                                    swal({
                                          title: "Correspondencia Enviada",
                                          icon: "success",
                                          buttons: false,
                                          timer: 3000
                                    });
                                    clean()

                              }
                              else {
                                    var doc = new jsPDF("p", "mm", [79.5, 83]);

                                    doc.setFont("Times-Roman");
                                    doc.setFontSize(9);
                                    var path = document.getElementById('IMAGEEXAMPLE')
                                    path = uniquePhoto(path)
                                    doc.text(27, 7, 'COMPROBANTE')

                                    doc.setFontType('bold')
                                    doc.text(29, 16, 'Fecha y Hora')
                                    doc.text(5, 30, 'Número:')
                                    doc.text(5, 35, 'Nombre:')
                                    doc.text(5, 40, 'Posible entrega:')

                                    doc.setFontType('normal')
                                    doc.setFontSize(6);
                                    doc.text(19, 35, '' + data.name)
                                    doc.setFontSize(9);
                                    doc.text(19, 30, '' + data.no)
                                    doc.text(24, 20, data.dateC)
                                    doc.text(27, 40, '' + data.dateF)
                                    doc.setFontSize(7);

                                    doc.text(10, 55, 'COMPROBANTE DE ENTREGA. *CONSERVARLO*')
                                    doc.addImage(path, 'JPEG', 29, 55.5, 40, 15);
                                    doc.setFontSize(5);
                                    doc.setFontType("italic");
                                    doc.text(22, 72, ' C/Pedro Henriquez  Ureña Esq. Pedro A. Lluberes.')
                                    doc.text(29, 74, 'Tel: 809-686-5959 Ext: 276')

                                    //CUADRADO EXTERNO 
                                    doc.rect(2, 2, 76, 80);
                                    doc.line(3, 50, 75, 50);
                                    doc.save(`Comprobante ${data.no}.pdf`);



                                    swal({
                                          title: "Correspondencia Editada",
                                          text: "La Correspondencia ha sido editada correctamente",
                                          icon: "success",
                                          buttons: false,
                                          timer: 3000
                                    });
                                    clean()
                              }

                        })
                        .catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "No se ha adjuntado ningún PDF",
                                          icon: "warning",
                                          buttons: false,
                                          timer: 5000
                                    });
                              }
                        });
            }

            //CHANGE - Requerimeintos Creación
            document.getElementById('Services').addEventListener("change", function (event) {
                  if (document.getElementById('Services').value == '25') {
                        document.getElementById("DepartamentoDIV").hidden = false
                        document.getElementById("De").hidden = false
                  } else {
                        requirements('Services')
                  }
            });

            document.getElementById('Departament').addEventListener("change", function (event) {
                  if (document.getElementById('Departament').value == '37') {
                        employedList("37")
                        document.getElementById("EmployedDIV").hidden = false
                  }
            });

            document.getElementById('TypeInput').addEventListener("change", function (event) {
                  document.getElementById("EmployedDIV").hidden = true
                  document.getElementById('Type').hidden = false
                  document.getElementById("TypeDIV").className = "form-group col-md-6"
                  document.getElementById("NameDI").className = "form-group col-md-4"
                  document.getElementById("SubjectDIV").className = "form-group col-md-4"
                  document.getElementById("ObservationsDIV").className = "form-group col-md-4"
                  document.getElementById("DepartamentoDIV").hidden = true
                  document.getElementById("BodyDIV").hidden = true
                  document.getElementById("NoDIV").hidden = false
                  document.getElementById("NoTradeDIV").hidden = false
                  document.getElementById("DateComDIV").hidden = false
                  document.getElementById("ReferenceDIV").hidden = false
                  document.getElementById("AnexoDIV").hidden = false
                  document.getElementById("SenderDIV").hidden = false
                  document.getElementById("ServicesID").hidden = false
                  document.getElementById("De").hidden = true

                  if (document.getElementById('TypeInput').value == "DOCUMENTOS OFICIALES") {
                        document.getElementById("NameDiv").innerHTML = "Nombre de la Institución"
                        document.getElementById("IdentityDIV").hidden = true
                        document.getElementById("RepresentativeDIV").hidden = true
                        document.getElementById("NameDI").hidden = false
                  }
                  else if (document.getElementById('TypeInput').value == "CONTRIBUYENTE") {
                        document.getElementById("NameDiv").innerHTML = "Nombre del Contribuyente"
                        document.getElementById("IdentityDIV").hidden = false
                        document.getElementById("RepresentativeDIV").hidden = false
                        document.getElementById("NameDI").hidden = false
                  }
                  else if (document.getElementById('TypeInput').value == "ENVIOS DEPARTAMENTALES") {
                        document.getElementById("DepartamentoDIV").hidden = false
                        document.getElementById("NameDiv").innerHTML = "Nombre del Encargado"
                        document.getElementById("TypeDIV").className = "form-group col-md-12"
                        document.getElementById("NameDI").className = "form-group col-md-6"
                        document.getElementById("NameDI").hidden = true
                        document.getElementById("SubjectDIV").className = "form-group col-md-12"
                        document.getElementById("BodyDIV").className = "form-group col-md-12"
                        document.getElementById("BodyDIV").hidden = false
                        document.getElementById("ObservationsDIV").className = "form-group col-md-12"
                        document.getElementById("IdentityDIV").hidden = true
                        document.getElementById("RepresentativeDIV").hidden = true
                        document.getElementById("NoDIV").hidden = true
                        document.getElementById("NoTradeDIV").hidden = true
                        document.getElementById("DateComDIV").hidden = true
                        document.getElementById("ReferenceDIV").hidden = true
                        document.getElementById("AnexoDIV").hidden = true
                        document.getElementById("SenderDIV").hidden = true
                        document.getElementById("ServicesID").hidden = true
                        document.getElementById("De").hidden = false
                  }
            });

            //Enter

            document.getElementById('No').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        create()
                  }
            });

            document.getElementById('Representative').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        create()
                  }
            });

            document.getElementById('Sender').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        create()
                  }
            });

            document.getElementById('Identity').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        create()
                  }
            });

            document.getElementById('Subject').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        create()
                  }
            });

            setInterval(() => {
                  Get()
                  GetDespacho()
            }, 30000);
            break;
}
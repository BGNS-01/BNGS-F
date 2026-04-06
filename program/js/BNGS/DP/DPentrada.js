switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            var DateA = new Date()
            IDLength = 0;
            IdCorres = 0;
            Subject = ''
            var typeUser = '';


            date()
            departamentList()
            security()

            // Principal List
            function Get() {
                  //Request Get Datatable
                  axios.get(`${url}/Comunication/GetDP/${localStorage.getItem('User')}/${typeUser}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    IDLength = res.data.length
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
                                                            defaultContent: "<div style=\"text-align: center\"><button data-toggle=\"tooltip\" title=\"Recibido \" data-placement=\"top\" id=\"received\" class=\"btn btn-outline-primary\"><i class=\"bi bi-check-all\"></i></button><button data-toggle=\"tooltip\" title=\"Rastreo\"  data-placement=\"top\" id=\"trackingButton\"  class=\"btn btn-success\"> <i class=\"bi bi-geo-fill\"></i></button><button data-toggle=\"tooltip\" title=\"Salida\" data-placement=\"top\" id=\"output\" class=\"btn btn-outline-danger\">Salida</button></div>"
                                                      },
                                                      { data: 'no' },
                                                      { data: 'codeDG' },
                                                      { data: 'dateCorr' },
                                                      { data: 'dateCom' },
                                                      { data: 'dateFina' },
                                                      { data: 'headline' },
                                                      { data: 'identity' },
                                                      { data: 'subject' },
                                                      { data: 'observations' },
                                                ],
                                                "order": [[0, "desc"]],
                                                aLengthMenu: [[-1], ["Todo"]],
                                                //aLengthMenu: [[05, 10, 25, 50, 100], [05, 10, 25, 50, 100]],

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

                                          // Al hace click en la fila
                                          $('#table tbody').on('click', 'tr', function () {
                                                var data = table.row(this).data();
                                                // Modal de Detalles
                                                $('#modalDetails').modal();
                                                document.getElementById('No').value = data.no
                                                document.getElementById('DateCom').value = data.dateCom
                                                document.getElementById('DateCorr').value = data.dateCorr
                                                document.getElementById('DateFina').value = data.dateFina
                                                document.getElementById('Representative').value = data.representative
                                                document.getElementById('Headline').value = data.headline
                                                document.getElementById('Identity').value = data.identity
                                                document.getElementById('Subject').value = data.subject
                                                document.getElementById('Annexed').value = data.annexed
                                                document.getElementById('Observations').value = data.observations
                                                document.getElementById('Services').value = data.idService
                                                document.getElementById('User').value = data.user
                                                document.getElementById('AddressedTo').value = data.addressedTo
                                                document.getElementById('TypeDocument').value = data.typeDocument
                                                document.getElementById('DepartamentS').value = data.documentLocation
                                                //Requirements
                                                axios.get(`${url}/Requirement/GetRequirements/${data.idService}`, {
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
                                                                  switch (true) {
                                                                        case i == 1:
                                                                              requirements = dt[0].requirement1
                                                                              break;
                                                                        case i == 2:
                                                                              requirements = dt[0].requirement2
                                                                              break;
                                                                        case i == 3:
                                                                              requirements = dt[0].requirement3
                                                                              break;
                                                                        case i == 4:
                                                                              requirements = dt[0].requirement4
                                                                              break;
                                                                        case i == 5:
                                                                              requirements = dt[0].requirement5
                                                                              break;
                                                                        case i == 6:
                                                                              requirements = dt[0].requirement6
                                                                              break;
                                                                        case i == 7:
                                                                              requirements = dt[0].requirement7
                                                                              break;
                                                                        case i == 8:
                                                                              requirements = dt[0].requirement8
                                                                              break;
                                                                        case i == 9:
                                                                              requirements = dt[0].requirement9
                                                                              break;
                                                                        case i == 10:
                                                                              requirements = dt[0].requirement10
                                                                              break;

                                                                  }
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


                                                axios.get(`${url}/Service/GetDepartament/${data.idService}`, {
                                                      responseType: 'json'
                                                })
                                                      .then(function (res) {
                                                            document.getElementById('Services').value = res.data.name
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
                                                axios.get(`${url}/Correspondence/GetPDF/${data.id}`, {
                                                      responseType: 'json'
                                                })
                                                      .then(function (res) {
                                                            if (res.status == 200) {
                                                                  document.getElementById('detailsPDF').src = `data:application/pdf;base64,${res.data}`
                                                                  document.getElementById('detailsPDF').name = `Document`
                                                                  document.getElementById('pdfDownload').href = `data:application/pdf;base64,${res.data}`
                                                                  document.getElementById('pdfDownload').download = `${data.id}`
                                                                  console.log(document.getElementById('detailsPDF').src)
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
                                          });

                                          // Al hacer click en uno de los botones
                                          $('#table tbody').on('click', 'button', function () {
                                                var action = this.id;
                                                var data = table.row($(this).parents('tr')).data();
                                                if (action == 'trackingButton') {
                                                      $('#trackingtable').DataTable().destroy();
                                                      tracking(data.no)
                                                      $('#modalTracking').modal();
                                                      e.stopPropagation()
                                                }
                                                else if (action == 'output') {
                                                      clean()
                                                      $('#button1').remove();
                                                      debugger
                                                      $('#button').remove();
                                                      var ParentElem = document.getElementById('buttonx')
                                                      axios.get(`${url}/Trackings/GetIdList/${data.no}`, {
                                                            responseType: 'json'
                                                      })
                                                            .then(function (res) {
                                                                  if (res.data.length == 1) {
                                                                        swal({
                                                                              title: "Marcar Documento Como Recibido",
                                                                              text: "Debes marcar el Documento como Recibido para continuar",
                                                                              icon: "warning"
                                                                        });
                                                                  } else {

                                                                        IdCorres = data.id
                                                                        Subject = data.subject
                                                                        document.getElementById('NameS').innerHTML = `No. Correspondencia : ${data.no}`
                                                                        document.getElementById('HeadlineS').innerHTML = `Titular : ${data.headline}`
                                                                        document.getElementById('SAddressedTo').value = data.addressedTo
                                                                        $('#SAddressedTo').selectpicker('refresh');
                                                                        document.getElementById('SObservations').value = ''
                                                                        createAlert(' Fecha de entrega', 'La fecha de entrega es ' + data.dateFina, '', 'warning', true, false, 'alert1')
                                                                        employedList(data.addressedTo)
                                                                        var div = document.createElement('div')
                                                                        div.className = 'text-right pt-3'
                                                                        div.id = 'div'
                                                                        var button = document.createElement('button')
                                                                        button.id = 'button'
                                                                        button.className = 'btn btn-primary'
                                                                        button.textContent = 'Enviar'
                                                                        button.align = 'rigth'
                                                                        button.onclick = function () {
                                                                              sendDocument()
                                                                        }
                                                                        ParentElem.appendChild(div)
                                                                        div.appendChild(button)
                                                                        $('#modalExit').modal();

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
                                                      e.stopPropagation()
                                                }
                                                else if (action == 'received') {
                                                      confirm(data.no, data.dateCorrespondence, data.dateComunication, data.dateCorr, data.dateCom, data.representative, data.headline, data.identity, data.subject, data.annexed, data.observations, data.user, data.state, data.typeDocument, data.category, data.documentLocation, data.addressedTo, data.requirements, data.dateFinalization, data.dateFina, data.idService, data.id, data.codeDG, data.specificUser, data.checkout)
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

            //Listado de Rastreo
            function tracking(id) {
                  axios.get(`${url}/Trackings/GetIdList/${id}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    document.getElementById('NameR').innerHTML = `Rastreo de ${res.data[0].no}`
                                    document.getElementById('HeadlineR').innerHTML = `Titular : ${res.data[0].headline}`
                                    var table = $('#trackingtable').DataTable({
                                          //Agregando datos recibidos a aray data
                                          data: res.data,

                                          //Columnas de las tablas
                                          columns: [
                                                { data: 'id', "visible": false },
                                                { data: 'documentLocation' },
                                                { data: 'state' },
                                                { data: 'addressedTo' },
                                                { data: 'subject' },
                                                { data: 'dateCorr' },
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

            function StateF(id, State) {
                  axios.put(`${url}/Correspondence/PutState/${id}/${State}/${localStorage.getItem('User')}`, {
                  }).then(function (response) {
                        refreshTable('table', `${url}/Correspondence/GetDP/${localStorage.getItem('DP')}/${localStorage.getItem('User')}/${typeUser}`)
                        swal({
                              title: "Archivo Recibido",
                              text: "Archivo Recibido",
                              icon: "success",
                              buttons: false,
                              timer: 1000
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

            function confirm(no, DateCorrespondence, DateComunication, DateCorr, DateCom, Representative, Headline, Identity, Subject, Annexed, Observations, User, State, TypeDocument, Category, DocumentLocation, AddressedTo, Requirements, DateFinalization, DateFina, IdService, id, CodeDG, SpecificUser, Checkout) {
                  if (State == 'Enviado') {
                        axios.post(`${url}/CorrespondenceTracking/Post`, {
                              No: +no,
                              DateCorrespondence: DateCorrespondence,
                              DateComunication: DateComunication,
                              DateCorr: DateCorr,
                              DateCom: DateCom,
                              Representative: Representative,
                              Headline: Headline,
                              Identity: Identity,
                              Subject: Subject,
                              Annexed: Annexed,
                              Observations: Observations,
                              User: localStorage.getItem('User'),
                              SpecificUser: SpecificUser,
                              State: 'Recibido',
                              TypeDocument: TypeDocument,
                              Category: Category,
                              DocumentLocation: DocumentLocation,
                              AddressedTo: 'ESPERA DE ASIGNACIÓN',
                              Requirements: Requirements,
                              DateFinalization: DateFinalization,
                              DateFina: DateFina,
                              CodeDG: CodeDG,
                              IdService: IdService,
                              Checkout: Checkout,
                              IdCorrespondence: +id
                        }).then(function (response) {
                              axios.post(`${url}/Trackings/Post`, {
                                    No: +no,
                                    DateCorrespondence: DateCorrespondence,
                                    DateComunication: DateComunication,
                                    DateCorr: DateCorr,
                                    DateCom: DateCom,
                                    Representative: Representative,
                                    Headline: Headline,
                                    Identity: Identity,
                                    Subject: Subject,
                                    Annexed: Annexed,
                                    Observations: Observations,
                                    User: localStorage.getItem('User'),
                                    SpecificUser: SpecificUser,
                                    State: 'Recibido',
                                    TypeDocument: TypeDocument,
                                    Category: Category,
                                    DocumentLocation: DocumentLocation,
                                    AddressedTo: 'ESPERA DE ASIGNACIÓN',
                                    Requirements: Requirements,
                                    DateFinalization: DateFinalization,
                                    CodeDG: CodeDG,
                                    DateFina: DateFina,
                                    IdService: IdService,
                                    Checkout: Checkout,
                                    IdCorrespondence: +id
                              }).then(function (response) {
                                    StateF(id, 'Recibido')
                                    refreshTable('table', `${url}/Correspondence/GetDP/${localStorage.getItem('DP')}/${localStorage.getItem('User')}/${typeUser}`)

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
                        refreshTable('table', `${url}/Correspondence/GetDP/${localStorage.getItem('DP')}/${localStorage.getItem('User')}/${typeUser}`)

                        swal({
                              title: "Archivo Recibido",
                              text: "Archivo Recibido",
                              icon: "success",
                              buttons: false,
                              timer: 1000
                        });

                  }
            }

            function sendDocument() {
                  if (document.getElementById('SAddressedTo').value == "" || document.getElementById('SObservations').value == "") {
                        swal({
                              title: "Campos Vacíos",
                              text: "Debes llenar los campos para continuar",
                              icon: "warning"
                        });
                  } else {
                        if (document.getElementById('SAddressedTo').value == "DIRECCIÓN GENERAL") {
                              swal({
                                    title: "Debe seleccionar un Departamento diferente al suyo",
                                    icon: "warning",
                                    buttons: false,
                                    timer: 2000
                              });
                        } else {
                              axios.put(`${url}/Correspondence/PutObservations/${IdCorres}/${localStorage.getItem('User')}/${document.getElementById('Employed').value}`, {
                                    AddressedTo: document.getElementById('SAddressedTo').value,
                                    Observations: document.getElementById('SObservations').value,
                                    Subject: Subject,
                              }).then(function (response) {
                                    axios.post(`${url}/CorrespondenceTracking/Post`, {
                                          No: +response.data.no,
                                          DateCorrespondence: response.data.dateCorrespondence,
                                          DateComunication: response.data.dateComunication,
                                          DateCorr: response.data.dateCorr,
                                          DateCom: response.data.dateCom,
                                          Representative: response.data.representative,
                                          Headline: response.data.headline,
                                          Identity: response.data.identity,
                                          Subject: response.data.subject,
                                          Annexed: response.data.annexed,
                                          Observations: response.data.observations,
                                          User: localStorage.getItem('User'),
                                          SpecificUser: document.getElementById('Employed').value,
                                          State: 'Enviado',
                                          TypeDocument: 'SALIDA',
                                          Category: response.data.category,
                                          DocumentLocation: localStorage.getItem('DP'),
                                          AddressedTo: document.getElementById('SAddressedTo').value,
                                          Requirements: response.data.requirements,
                                          DateFinalization: response.data.dateFinalization,
                                          DateFina: response.data.dateFina,
                                          Checkout: document.getElementById('Checkout').value,
                                          IdService: response.data.idService,
                                          CodeDG: response.data.codeDG,
                                          IdCorrespondence: +IdCorres
                                    }).then(function (response) {
                                          axios.post(`${url}/Trackings/Post`, {
                                                No: +response.data.no,
                                                DateCorrespondence: response.data.dateCorrespondence,
                                                DateComunication: response.data.dateComunication,
                                                DateCorr: response.data.dateCorr,
                                                DateCom: response.data.dateCom,
                                                Representative: response.data.representative,
                                                Headline: response.data.headline,
                                                Identity: response.data.identity,
                                                Subject: response.data.subject,
                                                Annexed: response.data.annexed,
                                                Observations: response.data.observations,
                                                User: localStorage.getItem('User'),
                                                SpecificUser: document.getElementById('Employed').value,
                                                State: 'Enviado',
                                                TypeDocument: 'SALIDA',
                                                Category: response.data.category,
                                                DocumentLocation: localStorage.getItem('DP'),
                                                AddressedTo: document.getElementById('SAddressedTo').value,
                                                Requirements: response.data.requirements,
                                                DateFinalization: response.data.dateFinalization,
                                                DateFina: response.data.dateFina,
                                                Checkout: document.getElementById('Checkout').value,
                                                IdService: response.data.idService,
                                                CodeDG: response.data.codeDG,
                                                IdCorrespondence: +IdCorres
                                          }).then(function (response) {
                                                $('#modalExit').modal('hide');
                                                refreshTable('table', `${url}/Correspondence/GetDP/${localStorage.getItem('DP')}/${localStorage.getItem('User')}/${typeUser}`)

                                                IdCorres = 0
                                                swal({
                                                      title: "Información Enviada ",
                                                      text: "Información Enviada a " + document.getElementById('SAddressedTo').value,
                                                      icon: "success",
                                                      buttons: false,
                                                      timer: 2000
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
                  }
            }

            function terminateProcess(id) {
                  if (document.getElementById('SAddressedTo').value == "" || document.getElementById('SObservations').value == "") {
                        swal({
                              title: "Campos Vacíos",
                              text: "Debes llenar los campos para continuar",
                              icon: "warning"
                        });
                  } else {
                        axios.put(`${url}/Correspondence/FinalizateProcess/${id}/${localStorage.getItem('User')}/${document.getElementById('Employed').value}`, {
                              AddressedTo: document.getElementById('SAddressedTo').value,
                              Observations: document.getElementById('SObservations').value,
                              Subject: Subject,
                        }).then(function (response) {
                              axios.post(`${url}/CorrespondenceTracking/Post`, {
                                    No: +response.data.no,
                                    DateCorrespondence: response.data.dateCorrespondence,
                                    DateComunication: response.data.dateComunication,
                                    DateCorr: response.data.dateCorr,
                                    DateCom: response.data.dateCom,
                                    Representative: response.data.representative,
                                    Headline: response.data.headline,
                                    Identity: response.data.identity,
                                    Subject: response.data.subject,
                                    Annexed: response.data.annexed,
                                    Observations: response.data.observations,
                                    User: localStorage.getItem('User'),
                                    State: 'Concluído',
                                    TypeDocument: 'SALIDA',
                                    Category: 'Finalizado',
                                    DocumentLocation: localStorage.getItem('DP'),
                                    SpecificUser: document.getElementById('Employed').value,
                                    AddressedTo: 'SERVICIO AL CLIENTE',
                                    Requirements: response.data.requirements,
                                    DateFinalization: response.data.dateFinalization,
                                    DateFina: response.data.dateFina,
                                    Checkout: document.getElementById('Checkout').value,
                                    CodeDG: response.data.codeDG,
                                    IdService: response.data.idService,
                                    IdCorrespondence: +IdCorres
                              }).then(function (response) {
                                    axios.post(`${url}/Trackings/Post`, {
                                          No: +response.data.no,
                                          DateCorrespondence: response.data.dateCorrespondence,
                                          DateComunication: response.data.dateComunication,
                                          DateCorr: response.data.dateCorr,
                                          DateCom: response.data.dateCom,
                                          Representative: response.data.representative,
                                          Headline: response.data.headline,
                                          Identity: response.data.identity,
                                          Subject: response.data.subject,
                                          Annexed: response.data.annexed,
                                          Observations: response.data.observations,
                                          User: localStorage.getItem('User'),
                                          SpecificUser: document.getElementById('Employed').value,
                                          State: 'Concluído',
                                          TypeDocument: 'SALIDA',
                                          Category: 'Finalizado',
                                          DocumentLocation: localStorage.getItem('DP'),
                                          AddressedTo: 'SERVICIO AL CLIENTE',
                                          Requirements: response.data.requirements,
                                          CodeDG: response.data.codeDG,
                                          DateFinalization: response.data.dateFinalization,
                                          DateFina: response.data.dateFina,
                                          Checkout: document.getElementById('Checkout').value,
                                          IdService: response.data.idService,
                                          IdCorrespondence: +IdCorres
                                    }).then(function (response) {
                                          $('#modalExit').modal('hide');
                                          refreshTable('table', `${url}/Correspondence/GetDP/${localStorage.getItem('DP')}/${localStorage.getItem('User')}/${typeUser}`)
                                          IdCorres = 0
                                          swal({
                                                title: "Proceso Concluído",
                                                text: "En Documento fue remitido a Servicio al Cliente",
                                                icon: "success",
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
            }

            //Funcion para agregar el listado a <select>
            function departamentList() {
                  var select = document.getElementById("SAddressedTo");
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
                              $(`#SAddressedTo`).selectpicker('refresh');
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

            function date() {
                  var Diaa = DateA.getDate()
                  if (Diaa >= 10) {
                        Dia = DateA.getDate()
                  }
                  if (Diaa <= 9) {
                        Dia = `0${DateA.getDate()}`
                  }
                  Mes = DateA.getMonth() + 1
                  if (Mes <= 9) {
                        Mes = `0${Mes}`
                  }
                  else {
                        Mes = Mes
                  }
            }

            function employedList(departament) {
                  var select = document.getElementById("Employed");
                  removeOptions(select)
                  axios.get(`${url}/Correspondence/GetEmployedDP/${departament}`, {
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
                              $(`#Employed`).selectpicker('refresh');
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

            document.getElementById('SAddressedTo').addEventListener("change", function (event) {
                  employedList(document.getElementById('SAddressedTo').value)
                  var button = document.getElementById('button')

                  if (document.getElementById('SAddressedTo').value == 'SERVICIO AL CLIENTE') {
                        buttonTerminate()
                  } else {
                        buttonSend()
                  }
            });

            function buttonTerminate() {
                  button.innerHTML = 'Finalizar Proceso'
                  button.onclick = function () {
                        terminateProcess(+IdCorres)
                  }
                  button.className = 'btn btn-danger'
                  document.getElementById('EVision').hidden = true

            }

            function buttonSend() {
                  button.innerHTML = 'Enviar'
                  button.onclick = function () {
                        sendDocument()
                  }
                  button.className = 'btn btn-primary'
                  document.getElementById('EVision').hidden = false

            }

            function removeOptions(selectElement) {
                  var i, L = selectElement.options.length - 1;
                  for (i = L; i >= 1; i--) {
                        selectElement.remove(i);
                  }
            }

            //Alertas
            function createAlert(title, summary, details, severity, dismissible, autoDismiss, appendToId) {
                  var iconMap = {
                        info: "fa fa-info-circle",
                        success: "fa fa-thumbs-up",
                        warning: "fa fa-exclamation-triangle",
                        danger: "fa ffa fa-exclamation-circle"
                  };

                  var iconAdded = false;

                  var alertClasses = ["alert", "animated", "flipInX"];
                  alertClasses.push("alert-" + severity.toLowerCase());

                  if (dismissible) {
                        alertClasses.push("alert-dismissible");
                  }

                  var msgIcon = $("<i />", {
                        "class": iconMap[severity] // you need to quote "class" since it's a reserved keyword
                  });

                  var msg = $("<div />", {
                        "class": alertClasses.join(" ") // you need to quote "class" since it's a reserved keyword
                  });

                  if (title) {
                        var msgTitle = $("<h4 />", {
                              html: title
                        }).appendTo(msg);

                        if (!iconAdded) {
                              msgTitle.prepend(msgIcon);
                              iconAdded = true;
                        }
                  }

                  if (summary) {
                        var msgSummary = $("<strong />", {
                              html: summary
                        }).appendTo(msg);

                        if (!iconAdded) {
                              msgSummary.prepend(msgIcon);
                              iconAdded = true;
                        }
                  }

                  if (details) {
                        var msgDetails = $("<p />", {
                              html: details
                        }).appendTo(msg);

                        if (!iconAdded) {
                              msgDetails.prepend(msgIcon);
                              iconAdded = true;
                        }
                  }


                  if (dismissible) {
                        var msgClose = $("<span />", {
                              "class": "close", // you need to quote "class" since it's a reserved keyword
                              "data-dismiss": "alert",
                              html: "<i class='fa fa-times-circle'></i>"
                        }).appendTo(msg);
                  }

                  $('#' + appendToId).prepend(msg);
                  setTimeout(function () {
                        msg.addClass("flipOutX");
                        setTimeout(function () {
                              msg.remove();
                        }, 100000);
                  }, 100000);

                  if (autoDismiss) {
                        setTimeout(function () {
                              msg.addClass("flipOutX");
                              setTimeout(function () {
                                    msg.remove();
                              }, 100);
                        }, 100);
                  }
            }

            // Refrescar Tabla
            function refreshTable(tableId, urlData) {
                  $.getJSON(urlData, null, function (json) {
                        table = $(tableId).dataTable();
                        oSettings = table.fnSettings();

                        table.fnClearTable(this);

                        for (var i = 0; i < json.length; i++) {
                              table.oApi._fnAddData(oSettings, json[i]);
                        }

                        oSettings.aiDisplay = oSettings.aiDisplayMaster.slice();
                        table.fnDraw();

                        if (json.length > IDLength) {
                              IDLength = json.length
                              createAlert(' Nueva Correspondencia', 'Correspondencia Recibida', '', 'danger', true, false, 'alert')


                        }
                        if (json.length < IDLength) {
                              IDLength = json.length

                        }
                        else {


                        }
                  });
            }

            // clean los Campos
            function clean() {
                  refreshTable('table', `${url}/Correspondence/GetDP/${localStorage.getItem('DP')}/${localStorage.getItem('User')}/${typeUser}`)
                  $('input[type="text"]').val('');
                  $('select').val('');
                  $('#Employed').selectpicker('refresh');
            }

            setInterval(() => {
                  refreshTable('table', `${url}/Correspondence/GetDP/${localStorage.getItem('DP')}/${localStorage.getItem('User')}/${typeUser}`)

            }, 100000);
            break;
}
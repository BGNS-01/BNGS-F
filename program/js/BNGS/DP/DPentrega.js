switch (user) {
      case user = null:
          window.location.replace('/index.html')
          break;
      default:
          security()
          var Id = 0
  
          function Get() {
              //Request Get Datatable
              axios.get(`${url}/Correspondence/GetDepartament/${localStorage.getItem('DP')}`, {
                  responseType: 'json'
              })
                  .then(function (res) {
                      if (res.status == 200) {
                          IDLength = res.data.length
                          $(document).ready(function () {
                              var table = $('#table').DataTable({
                                  data: res.data,
                                  //Columnas de las tablas
                                  columns: [
                                      { data: 'id', "visible": false },
                                      {
                                          data: null,
                                          className: "center",
                                          defaultContent: "<div style=\"text-align: center\"><button data-toggle=\"tooltip\" title=\"Entregado\" data-placement=\"top\" id=\"deliverButton\" class=\"btn btn-outline-danger\">Entregar</button></div>"
                                      },
                                      { data: 'no' },
                                      { data: 'codeDG' },
                                      { data: 'dateCorr' },
                                      { data: 'dateCom' },
                                      { data: 'dateFina' },
                                      { data: 'headline' },
                                      { data: 'identity' },
                                      { data: 'subject' },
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
                                  $('#trackingtable').DataTable().destroy();
                                  tracking(data.no)
                                  $('#modalTracking').modal();
                                  e.stopPropagation()
                              });
  
                              // Al hacer click en uno de los botones
                              $('#table tbody').on('click', 'button', function () {
                                  var action = this.id;
                                  var data = table.row($(this).parents('tr')).data();
                                  if (action == 'deliverButton') {
                                      Id = data.id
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
                                        "order": [[ 0, "desc" ]],
  
  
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
  
          //Refrescar Tabla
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
  
          //Enviar Documento
          function deliverDocument() {
              if (document.getElementById('Deliver').value == '') {
                  swal({
                      title: "Campos Vacíos",
                      text: "Debes llenar los campos para continuar",
                      icon: "warning"
                  });
              } else {
                  axios.put(`${url}/Correspondence/PutEntregate/${Id}/${localStorage.getItem('User')}/${document.getElementById('Deliver').value}`, {
                    DocumentLocation: localStorage.getItem('DP'),
                    AddressedTo: 'FINALIZACIÓN DEL PROCESO',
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
                          SpecificUser: 'GENERAL',
                          State: `Entregado a ${document.getElementById('Deliver').value}`,
                          TypeDocument: 'SALIDA',
                          Category: 'Finalizado',
                          DocumentLocation: localStorage.getItem('DP'),
                          AddressedTo: 'FINALIZACIÓN DEL PROCESO',
                          Requirements: response.data.requirements,
                          DateFinalization: response.data.dateFinalization,
                          DateFina: response.data.dateFina,
                          IdService: response.data.idService,
                          CodeDG: response.data.codeDG,
                          IdCorrespondence: +response.data.id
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
                              SpecificUser: 'GENERAL',
                              State: `Entregado a ${document.getElementById('Deliver').value}`,
                              TypeDocument: 'SALIDA',
                              Category: 'Finalizado',
                              DocumentLocation: localStorage.getItem('DP'),
                              AddressedTo: 'FINALIZACIÓN DEL PROCESO',
                              Requirements: response.data.requirements,
                              DateFinalization: response.data.dateFinalization,
                              DateFina: response.data.dateFina,
                              IdService: response.data.idService,
                              CodeDG: response.data.codeDG,
                              IdCorrespondence: +response.data.id
                          }).then(function (response) {
                              $('#modalDeliver').modal('hide');
                              refreshTable('table', `${url}/Correspondence/GetDepartament/${localStorage.getItem('DP')}`)
                              swal({
                                  title: "Entregado ",
                                  test: "El Documento ha sido entregado ",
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
  
          //Function all getAll
          function getAll() {
              refreshTable('table1', `${url}/Correspondence/GetDepartament/${localStorage.getItem('DP')}`)
          }
  
          // Enter
          document.getElementById('Deliver').addEventListener("keyup", function (event) {
              if (event.keyCode === 13) {
                  event.preventDefault();
                  deliverDocument()
              }
          });
  
          setInterval(() => {
              refreshTable('table', `${url}/Correspondence/GetDepartament/${localStorage.getItem('DP')}`)
  
          }, 100000);
  
          break;
  }
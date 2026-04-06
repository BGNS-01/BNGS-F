switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            //Variables
            IDLength = 0;
            IdCorres = 0;

            //Funciones
            security()

            // Principal List
            function Get() {
                  //Request Get Datatable
                  axios.get(`${url}/Trackings/GetDP/${localStorage.getItem('DP')}/${localStorage.getItem('User')}`, {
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
                                                            defaultContent: "<div style=\"text-align: center\"><button data-toggle=\"tooltip\" title=\"Rastreo\"  data-placement=\"top\" id=\"trackingButton\"  class=\"btn btn-outline-danger\"> Rastreo</button></div>"
                                                      },
                                                      { data: 'no' },
                                                      { data: 'checkout' },
                                                      { data: 'dateCorr' },
                                                      { data: 'dateCom' },
                                                      { data: 'dateFina' },
                                                      { data: 'representative' },
                                                      { data: 'headline' },
                                                      { data: 'identity' },
                                                      { data: 'subject' },
                                                      { data: 'annexed' },
                                                      { data: 'observations' },
                                                      { data: 'typeDocument' },
                                                      { data: 'user' },
                                                      { data: 'addressedTo' },
                                                      { data: 'state' },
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

                                          // Al hace click en la fila
                                          $('#table tbody').on('click', 'tr', function () {
                                                var data = table.row(this).data();
                                                // Modal de Detalles
                                                // Modal de Detalles
                                                $('#modalDetails').modal();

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

                                                //PDF
                                                axios.get(`${url}/Correspondence/GetPDF/${data.idCorrespondence}`, {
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
                                                else if (action == 'pdf') {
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
                              }, 1000);
                        }, 1000);
                  }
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

                  });
            }

            //Funcion de Buscar
            function search() {
                  var DateI = document.getElementById('DateI').value
                  var DateF = document.getElementById('DateF').value
                  var TypeDocumentD = document.getElementById('TypeDocumentD').value
                  refreshTable('table', `${url}/Trackings/GetRank/${DateI}/${DateF}/${localStorage.getItem('DP')}/${TypeDocumentD}`)
            }

            // Request Get all DG
            function getAll() {
                  refreshTable('table', `${url}/Trackings/GetDP/${localStorage.getItem('DP')}/${localStorage.getItem('User')}`)
            }

            setInterval(() => {
                  refreshTable('table', `${url}/Trackings/GetDP/${localStorage.getItem('DP')}/${localStorage.getItem('User')}`)
            }, 100000);
            break;
} 
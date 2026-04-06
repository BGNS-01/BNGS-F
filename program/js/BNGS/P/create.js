switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:

            var Id = 0;
            var UserName = ''

            security()

            function GetByUser() {
                  //Request Get Datatable
                  axios.get(`${url}/Planning/GetByUser/${UserName}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    var table = $('#table').DataTable({

                                          //Agregando datos recibidos a aray data
                                          data: res.data,

                                          //Columnas de las tablas
                                          columns: [
                                                { data: 'id', "visible": false },
                                                { data: 'name' },
                                                { data: 'plot' },
                                                { data: 'buildingSite' },
                                                { data: 'dc' },
                                                { data: 'municipality' },
                                                { data: 'certificateTitle' },
                                                { data: 'owner' },
                                                { data: 'state' },
                                                { data: 'solution' },
                                                { data: 'user' },
                                          ],

                                          aLengthMenu: [[20, 50, 100 - 1], [20, 50, 100, "Todo"]],
                                          "order": [[0, "desc"]],

                                          //Cambiando el Lenguaje por defecto a Español
                                          language: {
                                                "sProcessing": "Procesando...",
                                                "sLengthMenu": "Mostrar _MENU_ registros",
                                                "sZeroRecords": "No se encontraron resultados",
                                                "sEmptyTable": "Ningún dato disponible en esta tabla",
                                                "sInfo": "_START_ al _END_ de _TOTAL_ registros",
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

                                          //Agregando valores a Inputs.
                                          document.getElementById("Name").value = data.name
                                          document.getElementById("Plot").value = data.plot
                                          document.getElementById("BuildingSite").value = data.buildingSite
                                          document.getElementById("DC").value = data.dc
                                          document.getElementById("Municipality").value = data.municipality
                                          document.getElementById("CertificateTitle").value = data.certificateTitle
                                          document.getElementById("Owner").value = data.owner
                                          document.getElementById("State").value = data.state
                                          document.getElementById("Solution").value = data.solution
                                          Id = data.id

                                          //Mensaje Emergente de Datos Seleccionados
                                          swal({
                                                title: `El Reporte ${data.name} seleccionado`,
                                                text: 'Reporte Seleccionado Correctamente',
                                                icon: `success`,
                                                buttons: false,
                                                timer: 2000

                                          })

                                          //Inicio de la Pagina
                                          window.scrollTo(0, 0)

                                          //Actualizar Selects del Codigo
                                          $('#Municipality').selectpicker('refresh');

                                          //Cambiar Botón Guardar por Editar
                                          document.getElementById("add").innerText = 'Editar'
                                    });

                              }
                        })
                        .catch(function (error) {

                              //En caso de Error
                              if (error.response) {
                                    swal({
                                          title: "Error de Connection",
                                          text: "Contactarse con Mesa de Ayuda",
                                          icon: "error",
                                    });
                              }
                        });
            }

            function Get() {
                  axios.get(`${url}/Register/GetName/${localStorage.getItem('User')}`, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    UserName = res.data
                                    GetByUser()
                              }
                        })
            }

            function generate() {

                  //Inicio Generar PDF
                  var doc = new jsPDF('l', 'pt', 'letter');
                  doc.setFont("Times-Roman");
                  pageHeight = doc.internal.pageSize.height;
                  specialElementHandlers = {
                        '#bypassme': function (element, renderer) {
                              return true
                        }
                  };
                  margins = {
                        top: 150,
                        bottom: 60,
                        left: 40,
                        right: 40,
                        width: 600
                  };
                  var y = 20;
                  doc.setLineWidth(2);
                  doc.text(350, y = y + 30, "Matriz de Reporte");

                  //Generar Tabla por Html
                  doc.autoTable({
                        html: '#table',
                        startY: 70,
                        styles: { font: "Times-Roman" },
                        theme: 'grid',

                        headStyles: {
                              halign: 'center'
                        },
                        columnStyles: {
                              0: {
                                    cellWidth: 70,
                              },
                              1: {
                                    cellWidth: 80,
                              },
                              2: {
                                    cellWidth: 50,
                              },
                              3: {
                                    cellWidth: 70,
                              },
                              4: {
                                    cellWidth: 75,
                              },
                              5: {
                                    cellWidth: 80,
                              },
                              6: {
                                    cellWidth: 75,
                              },
                              7: {
                                    cellWidth: 55,
                              },
                              8: {
                                    cellWidth: 80,
                              },
                              9: {
                                    cellWidth: 80,
                              },
                        },
                        styles: {
                              minCellHeight: 5
                        }
                  })
                  doc.save(`Matriz de Reporte ${UserName}.pdf`);
            }

            function clean() {
                  document.getElementById("Name").value = ''
                  document.getElementById("Plot").value = ''
                  document.getElementById("BuildingSite").value = ''
                  document.getElementById("DC").value = ''
                  document.getElementById("Municipality").value = ''
                  document.getElementById("CertificateTitle").value = ''
                  document.getElementById("Owner").value = ''
                  document.getElementById("State").value = ''
                  document.getElementById("Solution").value = ''
                  $('#Municipality').selectpicker('refresh');
                  Id = 0
                  document.getElementById("add").innerText = 'Guardar'
            }

            function create() {

                  waiting()

                  //Valores de los Inputs
                  var Name = document.getElementById("Name").value
                  var Plot = document.getElementById("Plot").value
                  var BuildingSite = document.getElementById("BuildingSite").value
                  var DC = document.getElementById("DC").value
                  var Municipality = document.getElementById("Municipality").value
                  var CertificateTitle = document.getElementById("CertificateTitle").value
                  var Owner = document.getElementById("Owner").value
                  var State = document.getElementById("State").value
                  var Solution = document.getElementById("Solution").value
                  var User = localStorage.getItem('User')

                  if (Name == '' || Plot == '' || Owner == '' || State == '') {
                        //Alerta de Guardar
                        swal({
                              title: "Debe rellenar los espacios señalados con *",
                              text: "Campos Obligatorios *",
                              icon: "warning",
                        });

                  } else {
                        /* create Usuario */
                        switch (Id, true) {
                              case Id == null || Id == 0:

                                    /* create Usuario */
                                    axios.post(`${url}/Planning/Post`, {
                                          Name: Name,
                                          Plot: Plot,
                                          BuildingSite: BuildingSite,
                                          DC: DC,
                                          Municipality: Municipality,
                                          CertificateTitle: CertificateTitle,
                                          Owner: Owner,
                                          State: State,
                                          Solution: Solution,
                                          User: User,
                                          Date: new Date(),
                                    }).then(function (response) {

                                          //Refrescar Tabla
                                          refreshTable('table', `${url}/Planning/GetByUser/${UserName}`)

                                          //Alerta de Guardar
                                          swal({
                                                title: "Reporte Guardado",
                                                text: "El Reporte ha sido Guardado exitosamente",
                                                icon: "success",
                                                buttons: false,
                                                timer: 2000
                                          });

                                          //Function clean
                                          clean()

                                    }).catch(function (error) {
                                          if (error.response) {
                                                swal({
                                                      title: "Error de Connection",
                                                      text: "Contactarse con Mesa de Ayuda",
                                                      icon: "error",
                                                });
                                          }
                                    });
                                    break;

                              /* Editar Registro */
                              case Id != null || Id != 0:

                                    axios.put(`${url}/Planning/Put/${Id}`, {
                                          ID: Id,
                                          Name: Name,
                                          Plot: Plot,
                                          BuildingSite: BuildingSite,
                                          DC: DC,
                                          Municipality: Municipality,
                                          CertificateTitle: CertificateTitle,
                                          Owner: Owner,
                                          State: State,
                                          Solution: Solution,
                                          User: User,
                                          Date: new Date(),
                                    }).then(function (response) {

                                          //Refrescar Tabla
                                          refreshTable('table', `${url}/Planning/GetByUser/${UserName}`)

                                          //Alerta de Guardado
                                          swal({
                                                title: "Reporte Editado",
                                                text: "El Reporte ha sido Editado exitosamente",
                                                icon: "success",
                                                buttons: false,
                                                timer: 2000
                                          });

                                          //Function clean
                                          clean()

                                    }).catch(function (error) {
                                          if (error.response) {
                                                swal({
                                                      title: "Error de Connection",
                                                      text: "Contactarse con Mesa de Ayuda",
                                                      icon: "error",
                                                });
                                          }
                                    });
                                    break;

                        }
                  }
            }

            function GetMunicipality() {
                  var select = document.getElementById("Municipality");
                  axios.get(`${url}/Planning/GetMunicipality`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              var data = res.data;
                              for (var i = 0; i < data.length; i++) {
                                    var opt = data[i].name
                                    var option = document.createElement("option");
                                    option.textContent = opt;
                                    option.value = data[i].name;
                                    select.appendChild(option);
                              }
                              $('#Municipality').selectpicker('refresh');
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

            function refreshTable(tableId, urlData) {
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

                              oSettings.aiDisplay = oSettings.aiDisplayMaster.slice();
                              table.fnDraw();
                        });
            }

            function waiting() {
                  swal({
                        title: "Espere unos segundos..",
                        text: "No presione nada",
                        icon: "warning",
                        buttons: false
                  });
            }


            break;
}
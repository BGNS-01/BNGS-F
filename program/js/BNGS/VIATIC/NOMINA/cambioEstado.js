switch (user) {
    case user = null:
          window.location.replace('/index.html')
          break;
    default:

          var StatusM = ''
          var ID = 0
          // Seguridad
          security()

          //Lista General
          function GetAll() {
                axios.get(`${url}/ViaticTracking/CambioEstado`, {
                      responseType: 'json'
                })
                      .then(function (res) {
                            if (res.status == 200) {

                                  axios.get(`${url}/Register/GetUser/${localStorage.getItem('User')}`, {
                                  })
                                        .then(function (response) {

                                              var table = $('#table').DataTable({

                                                    data: res.data,

                                                    columns: [
                                                          {
                                                                data: 'date',
                                                                render: function b(data) {
                                                                      return '<div style=\"text-align: center\"><button data-toggle=\"tooltip\" title=\"PDF\" data-placement=\"top\" id=\"PDF\" class=\"btn btn-danger\"><i class=\"bi bi-file-earmark-pdf\"></i></button></div>'

                                                                }
                                                          },
                                                          { data: 'code' },
                                                          { data: 'montoViatico',
                                                            render: function formatter(data) {
                                                                  data = +data
                                                                  data = data.toFixed(2)
                                                                  data = Intl.NumberFormat("en-US", {
                                                                      minimumFractionDigits: 2,
                                                                      maximumFractionDigits: 2,
                                                                  }).format(data)
                                                                  return data
                                                              }
                                                           },
                                                          { data: 'statusMoney' },
                                                          { data: 'province' },
                                                          { data: 'user' },
                                                          { data: 'dateUser' },
                                                          { data: 'fechaPago' },
                                                    ],
                                                    aLengthMenu: [[25, 50, 100], [25, 50, 100]],
                                                    "order": [[1, "desc"]],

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
                                              $('#table tbody').on('click', 'tr', function () {
                                                    var data = table.row(this).data();

                                                    if (data.statusMoney == "Pagado") {
                                                          StatusM = "Pendiente"
                                                    }
                                                    else {
                                                          StatusM = "Pagado"
                                                    }

                                                    axios.get(`${url}/ViaticTracking/GetStatusViatic/${data.code}`, {
                                                          responseType: 'json'
                                                    })
                                                          .then(function (res) {
                                                                axios.post(`${url}/ViaticHistory/PostHistory/${data.id}`, {
                                                                      Status: StatusM,
                                                                      Observations: `Se modificó el estado de ${data.statusMoney} a ${StatusM}`,
                                                                      Code: res.data.code,
                                                                      User: localStorage.getItem('User'),
                                                                      Province: res.data.province,
                                                                      DateUser: new Date(),
                                                                      RDateUser: new Date(),
                                                                      Receiver: "Estado",
                                                                      Transmitter: "Estado",
                                                                      ViaticTrackingID: res.data.id
                                                                }).then(function (response) {
                                                                      axios.put(`${url}/ViaticTracking/Put/${data.id}`, {
                                                                            ID: data.id,
                                                                            Status: StatusM,
                                                                            Observations: response.data.observations,
                                                                            Code: response.data.code,
                                                                            User: localStorage.getItem('User'),
                                                                            Province: response.data.province,
                                                                            DateUser: new Date(),
                                                                            RDateUser: new Date(),
                                                                            StatusMoney: StatusM,
                                                                            DepartamentID: 24,
                                                                            DocumentLocation: "DEPARTAMENTO DE CONTABILIDAD"
                                                                      }).then(function (response) {


                                                                            swal({
                                                                                  title: "Estado Cambiado",
                                                                                  text: `El Viatico ${data.code} se encuentra en estado ${StatusM}`,
                                                                                  icon: "success",
                                                                                  buttons: false,
                                                                                  timer: 2000
                                                                            });
                                                                            refreshTable('table', `${url}/ViaticTracking/CambioEstado`)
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

                                              });

                                              $('#table tbody').on('click', 'button', function () {
                                                    var action = this.id;
                                                    var data = table.row($(this).parents('tr')).data();

                                                    if (action == 'update') {
                                                          $('#historytable').DataTable().destroy();
                                                          history(data.code)
                                                          $('#modalHistory').modal();
                                                          e.stopPropagation()

                                                    }

                                                    if (action == "PDF") {
                                                          axios.get(`${url}/Viatic/GetPDF/${data.code}`, {
                                                                responseType: 'json'
                                                          })
                                                                .then(function (res) {
                                                                      if (res.status == 200) {
                                                                            $("#modalPDF").modal();
                                                                            document.getElementById('detailsPDF').src = `data:application/pdf;base64,${res.data}`
                                                                            document.getElementById('detailsPDF').name = `Document`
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
                                                          e.stopPropagation()

                                                    }
                                                    if (action == "send") {
                                                          axios.get(`${url}/ViaticHistory/SendTo/${data.code}/${localStorage.getItem("User")}`, {
                                                                responseType: 'json'
                                                          })
                                                                .then(function (res) {
                                                                      Code = data.code
                                                                      $("#modalSend").modal();
                                                                })
                                                                .catch(function (error) {
                                                                      if (error.response) {
                                                                            swal({
                                                                                  title: "Documento asignado",
                                                                                  icon: "warning",
                                                                                  buttons: false,
                                                                                  timer: 5000
                                                                            });
                                                                      }
                                                                });
                                                          e.stopPropagation()

                                                    }

                                              });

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

          function generate() {

                var table = $('#table').DataTable();
                table.page.len(-1).draw();

                //Inicio Generar PDF
                var doc = new jsPDF('l', 'pt', 'letter');
                doc.setFont("Timonth-Roman");
                var htmlstring = '';
                var tempVarToCheckPageHeight = 0;
                var pageHeight = 0;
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
                doc.text(310, y = y + 30, "Listado de Viaticos");

                //Generar Tabla por Html
                doc.autoTable({
                      html: '#table',
                      startY: 70,
                      styles: { font: "Timonth-Roman" },
                      theme: 'grid',
                      styles: {
                            minCellHeight: 5
                      }
                })
                doc.save(`Listado de Viatico Nómina.pdf`);
                table.page.len(10).draw();

          }

          function search() {
            var Start = document.getElementById("Start").value
            var Final = document.getElementById("Final").value
            refreshTable('table', `${url}/ViaticTracking/SearchCambioEstado/${Start}/${Final}`)
      }
          /* setTimeout(() => {
                var rows = document.getElementById("tbodyPrincipal").rows.length
                if (rows == 0) {
                      GetAll()
                }
          }, 1000) */


          break;
}
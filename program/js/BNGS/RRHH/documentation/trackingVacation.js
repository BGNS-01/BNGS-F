switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            security()

            //Historial de Vacaciones
            function Get() {
                  //Request Get Datatable
                  axios.get(`${url}/Vacations/GetAll`, {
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

                                                {
                                                      data: null,
                                                      className: "center",
                                                      defaultContent: "<div style=\"text-align: center\"><button data-toggle=\"tooltip\" title=\"Detalles\" data-placement=\"top\" id=\"delete\" class=\"btn btn-danger\">x</button></div>"
                                                },
                                                { data: 'name' },
                                                { data: 'superior' },
                                                { data: 'period' },
                                                {
                                                      data: 'initiation',
                                                      render: function formatter(data) {
                                                            data = data.replace("T00:00:00", "")
                                                            var elem = data.split('-')
                                                            day = elem[2]
                                                            month = elem[1]
                                                            year = elem[0]
                                                            return `${day}-${month}-${year}`
                                                      }
                                                },
                                                {
                                                      data: 'finalization',
                                                      render: function formatter(data) {
                                                            data = data.replace("T00:00:00", "")
                                                            var elem = data.split('-')
                                                            day = elem[2]
                                                            month = elem[1]
                                                            year = elem[0]
                                                            return `${day}-${month}-${year}`
                                                      }
                                                },
                                                {
                                                      data: 'reintegrate',
                                                      render: function formatter(data) {
                                                            data = data.replace("T00:00:00", "")
                                                            var elem = data.split('-')
                                                            day = elem[2]
                                                            month = elem[1]
                                                            year = elem[0]
                                                            return `${day}-${month}-${year}`
                                                      }
                                                },
                                                { data: 'days' },
                                                { data: 'pendingDay' },
                                                { data: 'user' },
                                                { data: 'nameUser' },
                                                { data: 'dateUser' },


                                          ],
                                          aLengthMenu: [[05, 10, 25, 50, 100], [05, 10, 25, 50, 100]],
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

                                    $('#table tbody').on('click', 'button', function () {
                                          var action = this.id;
                                          var data = table.row($(this).parents('tr')).data();
                                          if (action == "delete") {
                                                swal({
                                                      title: `Desea eliminar las Vacaciones de ${data.name}`,
                                                      icon: `warning`,
                                                      buttons: {
                                                            cancel: "Cancelar",
                                                            Ok: true

                                                      },
                                                })
                                                      .then((value) => {
                                                            switch (value) {
                                                                  case "Ok":
                                                                        axios.delete(`${url}/Vacations/DeleteVacation/${data.id}/${localStorage.getItem("User")}`, {
                                                                        }).then(function (response) {
                                                                              swal({
                                                                                    title: "Participante Eliminado",
                                                                                    icon: "warning",
                                                                                    buttons: false,
                                                                                    time: 3000
                                                                              });
                                                                              refreshTable('table', `${url}/Vacations/GetAll`)
                                                                        }).catch(function (error) {
                                                                              if (error.response) {
                                                                                    swal({
                                                                                          title: "No posee el Permiso",
                                                                                          text: "Comuniquese con el Administrador",
                                                                                          icon: "error",
                                                                                    });
                                                                              }
                                                                        });
                                                                        break;
                                                                  default:
                                                                        break;
                                                            }

                                                      });
                                                e.stopPropagation()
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
            /* Generar PDF */
            function generate() {
                  var table = $('#table').DataTable();
                  table.columns([1, 11,12]).visible(false);

                  //Inicio Generar PDF
                  var doc = new jsPDF('l', 'pt', 'letter');
                  doc.setFont("Timonth-Roman");
                  var y = 20;
                  doc.setLineWidth(2);
                  doc.text(310, y = y + 30, "Listado de Vacaciones ");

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
                  doc.save(`Listado de Vacaciones.pdf`);
                  table.columns([1, 11,12]).visible(true);
            }
            break;
}



switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            var Nameuser = ""
            var TypeUser = ''

            List('Departament', "Departament")
            view()

            // Principal List
            function Get() {
                  //Request Get Datatable
                  axios.get(`${url}/ComunicationTrackings/Despacho/${localStorage.getItem("User")}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    IDLength = res.data.length
                                    document.getElementById("DespachoLength").innerHTML = res.data.length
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
                                                            defaultContent: "<button data-toggle=\"tooltip\" title=\"Historial\" data-placement=\"top\" id=\"output\" class=\"btn btn-dark\"><i class=\"bi bi-card-list\"></i></button>"
                                                      },
                                                      { data: 'no' },
                                                      { data: 'codeDG' },
                                                      { data: 'documentLocation' },
                                                      { data: 'user' },
                                                      { data: 'subject' },
                                                      { data: 'dateC' },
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

                                                axios.get(`${url}/ComunicationHistory/TrackingState/${data.comunicationID}/${data.addressedTo}`, {
                                                      responseType: 'json'
                                                })
                                                      .then(function (res) {
                                                            debugger
                                                            confirm(data.typeInput, data.name, data.identity, data.representative, data.noTrade, data.no, data.date, data.dateC, data.dateComunication, data.dateCom, data.dateFinalization, data.dateF, data.subject, data.annexed, data.reference, data.sender, data.body, data.observations, data.specificUser, res.data, data.category, data.typeDocument, data.documentLocation, data.requirements, data.codeDG, data.serviceID, data.pdf, data.departamentID, data.addressedToID, data.comunicationID, data.checkout, data.user, data.id, data.addressedTo, data.comunicationTrackingsID)
                                                      })
                                                      .catch(function (error) {
                                                            axios.get(`${url}/Register/GetName/${localStorage.getItem("User")}`, {
                                                                  responseType: 'json'
                                                            })
                                                                  .then(function (res) {
                                                                        if (error.response.data != res.data) {
                                                                              swal({
                                                                                    title: "Entrada asignada",
                                                                                    text: `USUARIO: ${error.response.data}`,
                                                                                    icon: "warning",
                                                                                    buttons: false,
                                                                                    timer: 2000
                                                                              });
                                                                        }
                                                                        else {
                                                                              window.location.replace(`./SendData.html?${data.id}`)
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


                                                      });
                                                e.stopPropagation()
                                          });

                                          // Al hacer click en uno de los botones
                                          $('#table tbody').on('click', 'button', function () {
                                                var action = this.id;
                                                var data = table.row($(this).parents('tr')).data();
                                                if (action == 'output') {
                                                      $('#trackingtable').DataTable().destroy();
                                                      tracking(data.comunicationID)
                                                      $('#modalTracking').modal();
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

            document.getElementById('Departament').addEventListener("change", function (event) {
                  if (document.getElementById("Departament").value == DepartamentActual) {
                        employedList(DepartamentActual)
                        document.getElementById("SpecificUser").hidden = false
                  }
            });

            setInterval(() => {
                  refreshT('table', `${url}/ComunicationTrackings/Despacho/${localStorage.getItem('User')}`)
                  GetReceived()
            }, 30000);
            break;
}
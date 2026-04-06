switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:

            security()

            //Lista General
            function Get() {
                  axios.get(`${url}/SDGEmailSend/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    var table = $('#table').DataTable({

                                          //Agregando datos recibidos a aray data
                                          data: res.data,

                                          //Columnas de las tablas
                                          columns: [
                                                { data: 'code' },
                                                { data: 'date' },
                                                {
                                                      data: 'emails',
                                                      render: function e(data) {
                                                            data = data.replaceAll(",", "<br>")
                                                            return data
                                                      }
                                                },
                                          ],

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
                                          axios.get(`${url}/SDGRegister/SearchByCode/${data.code}`, {
                                                responseType: 'json'
                                          })
                                                .then(function (res) {
                                                      var response = res.data
                                                      document.getElementById("NameProject").innerHTML = `Nombre del Proyecto: ${response.nameProject}`
                                                      document.getElementById("Landlord").innerHTML = response.landlord
                                                      document.getElementById("Type").innerHTML = response.type
                                                      document.getElementById("Card").innerHTML = response.card
                                                      document.getElementById("Code").innerHTML = response.code
                                                      document.getElementById("DateEntry").innerHTML = response.dateEntry
                                                      document.getElementById("DateExpiration").innerHTML = response.dateExpiration
                                                      document.getElementById("DateExpirationSystem").innerHTML = response.dateExpirationSystem
                                                      document.getElementById("ValueArr").innerHTML = `${response.currency} ${formatter(response.valueArr)} en ${response.timeValueArr}`
                                                      axios.get(`${url}/SDGClients/SearchByID/${response.clientsID}`, {
                                                            responseType: 'json'
                                                      })
                                                            .then(function (res) {
                                                                  document.getElementById("Identity").innerHTML = res.data.identity
                                                                  document.getElementById("Tenant").innerHTML = res.data.tenant
                                                                  document.getElementById("Phone").innerHTML = res.data.phone
                                                                  document.getElementById("Representative").innerHTML = res.data.representative
                                                                  $('#modalDetails').modal();
                                                            })
                                                })
                                          e.stopPropagation()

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
            setInterval(() => {
                  var rows = document.getElementById("tbody").rows.length
                  if (rows == 0) {
                        Get()
                  }
            }, 1000);

            setInterval(() => {
                  refreshTable('table', `${url}/SDGEmailSend/GetAll`)
            }, 10000);
            break;
}
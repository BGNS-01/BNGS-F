switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            security()

            function Get() {
                  //Request Get Datatable
                  axios.get(`${url}/TrackingEmployed/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    $(document).ready(function () {
                                          $('#table').DataTable({
                                                //Agregando datos recibidos a aray data
                                                data: res.data,

                                                //Columnas de las tablas
                                                columns: [
                                                      { data: 'id', "visible": false },
                                                      { data: 'date' },
                                                      { data: 'user' },
                                                      { data: 'changes' },
                                                      { data: 'state' },
                                                      { data: 'identityCard' },
                                                      { data: 'name' },
                                                      { data: 'typeEmployed' },
                                                      { data: 'typePaysheet' },
                                                      { data: 'dateOfBirth' },
                                                      { data: 'city' },
                                                      { data: 'address' },
                                                      { data: 'telephone' },
                                                      { data: 'phone' },
                                                      { data: 'email' },
                                                      { data: 'civilStatus' },
                                                      { data: 'children' },
                                                      { data: 'position' },
                                                      { data: 'actualPosition' },
                                                      { data: 'otherInstitutions' },
                                                      { data: 'timeStatus' },
                                                      { data: 'salary' },
                                                      { data: 'departament' },
                                                      { data: 'admissionDate' },
                                                      { data: 'departureDate' },
                                                      { data: 'bloodType' },
                                                      { data: 'medicalCondition' },
                                                      { data: 'observations' },
                                                      { data: 'afp' },
                                                      { data: 'ars' },

                                                ],
                                                aLengthMenu: [[-1], ["Todo"]],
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
            break;
}
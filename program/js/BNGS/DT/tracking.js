switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            security()

            function GetAllReport() {
                  //Request Get Datatable
                  axios.get(`${url}/Tracking/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    $('#table').DataTable({
                                          //Agregando datos recibidos a aray data
                                          data: res.data,

                                          //Columnas de las tablas
                                          columns: [
                                                { data: 'id', "visible": false },
                                                { data: 'user' },
                                                { data: 'dateUser' },
                                                { data: 'date' },
                                                { data: 'name' },
                                                { data: 'description' },
                                                { data: 'departament' },
                                                { data: 'job' },
                                                { data: 'nameReceive' },
                                                { data: 'observations' },
                                                { data: 'typeReport' },

                                          ],
                                          aLengthMenu: [[-1], ['Todo']],

                                          aLengthMenu: [[20, 50, 100, -1], [20, 50, 100,'Todo']],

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
                                          },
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

            break;
}



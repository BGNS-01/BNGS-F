switch (user) {
      case user = null:
            window.location.replace('index.html')
            break;
      default:
            security()

            //Historial de Certificados
            function lista() {
                  //Request Get Datatable
                  axios.get(url + '/MonitoreoSolicitud/Get', {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    $(document).ready(function () {
                                          var table = $('#table').DataTable({
                                                //Agregando datos recibidos a aray data
                                                data: res.data,

                                                //Columnas de las tablas
                                                columns: [
                                                      { data: 'usuario' },
                                                      { data: 'fecha' },
                                                      { data: 'nombres' },
                                                      { data: 'apellidos' },
                                                      { data: 'cedula' },
                                                      { data: 'fechaNacimiento' },
                                                      { data: 'nacionalidad' },
                                                      { data: 'lugarNacimiento' },
                                                      { data: 'direccion' },
                                                      { data: 'telefono' },
                                                      { data: 'correo' },
                                                      { data: 'estadoCivil' },
                                                      { data: 'vehiculo' },
                                                      { data: 'licenciaC' },
                                                      { data: 'arsp' },
                                                      { data: 'afpp' },
                                                      { data: 'puestoSolicitado' },
                                                      { data: 'entrevistador' },
                                                      { data: 'cargo' },
                                                      { data: 'observaciones' },
                                                ],
                                                aLengthMenu: [[-1], ["Todo"]],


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
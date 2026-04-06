switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            security()
            var ID = 0;

            function Get() {
                  axios.get(`${url}/Formularios/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    var table = $('#table').DataTable({
                                          //Agregando datos recibidos a aray data
                                          data: res.data,

                                          //Columnas de las tablas
                                          columns: [
                                                {
                                                      data: null,
                                                      className: "center",
                                                      defaultContent: "<div style=\"text-align: center\"><button data-toggle=\"tooltip\" title=\"Editar\"  data-placement=\"top\" id=\"update\"  class=\"btn btn-outline-primary\"> Editar</button><button data-toggle=\"tootip\data-placement=\"top\" id=\"pdf\" class=\"btn btn-danger\">PDF</button></div>"
                                                },
                                                { data: 'code' },
                                                { data: 'date' },
                                                { data: 'subject' },
                                                { data: 'attached' },
                                                { data: 'observations' },
                                                { data: 'user' },
                                          ],
                                          aLengthMenu: [[25, 50, 100, -1], [25, 50, 100, "Todos"]],
                                          fixedHeader: true,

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

                                          //Boton Detalles
                                          if (action == 'pdf') {
                                                axios.post(`${url}/Formularios/PostHistorial`, {
                                                      User: localStorage.getItem("User"),
                                                      Nota: 'Se ha presionado el boton de imprimir para el Cod.' + data.code,
                                                      Date: '',
                                                      FormularioID: data.id,
                                                }).then(function (response) {
                                                      window.open('./Pdf.html?' + data.id)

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
                                          }
                                          if (action == 'update') {
                                                axios.get(`${url}/Register/GetUser/${localStorage.getItem('User')}`, {
                                                })
                                                      .then(function (res) {
                                                            if (res.data == "C" || res.data.includes('2')) {
                                                                  ID = data.id
                                                                  document.getElementById("Subject").value = data.subject
                                                                  document.getElementById("Attached").value = data.attached
                                                                  document.getElementById("Observations").value = data.observations
                                                                  document.getElementById("Code").value = data.code
                                                                  axios.get(`${url}/Formularios/GetDate`, {
                                                                        responseType: 'json'
                                                                  })
                                                                        .then(function (res) {
                                                                              document.getElementById("Date").value = res.data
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
                                                                  $("#modalEdit").modal();
                                                            } else {

                                                                  axios.get(`${url}/Safe/GetViolation/${localStorage.getItem('User')}/${localStorage.getItem('User')}`, {
                                                                        responseType: 'json'
                                                                  })

                                                                  swal({
                                                                        title: "Usted no posee Permiso",
                                                                        text: "Contactarse con Mesa de Ayuda",
                                                                        icon: "error",
                                                                  });

                                                            }
                                                      })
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

            function save() {

                  //Espere unos segundos
                  waiting()

                  //Valores de los Inputs
                  var Subject = document.getElementById("Subject").value;
                  var Attached = document.getElementById("Attached").value;
                  var Observations = document.getElementById("Observations").value;


                  if (Subject == '' || Attached == '') {
                        //Alerta de Guardar
                        swal({
                              title: "Llenar los campos obligatorios *",
                              icon: "warning",
                        });

                  } else {

                        /* Crear Usuario */
                        axios.put(`${url}/Formularios/Put/${ID}`, {
                              Code: document.getElementById("Code").value,
                              Subject: Subject,
                              Attached: Attached,
                              Observations: Observations,
                              Date: "",
                              ID: ID,
                              User: localStorage.getItem("User"),
                        }).then(function (response) {
                              axios.post(`${url}/Formularios/PostHistorial`, {
                                    User: localStorage.getItem("User"),
                                    Nota: `Se han modificado los datos del registro ${document.getElementById("Code").value}: Asunto:${Subject}. Anexo:${Attached}. Observaciones:${Observations}`,
                                    Date: '',
                                    FormularioID: +ID,
                              }).then(function (response) {

                                    //Refresca Tabla
                                    refreshTable('table', `${url}/Formularios/GetAll`)

                                    //Ocultar Modal
                                    $("#modalEdit").modal('hide');

                                    swal({
                                          title: "Registro Editado",
                                          icon: "success",
                                          buttons: false,
                                          timer: 2000
                                    });
                              })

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


            setTimeout(() => {
                  var rows = document.getElementById("tbody").rows.length
                  if (rows == 0) {
                        Get()
                  }
            }, 1000);
            break;
}
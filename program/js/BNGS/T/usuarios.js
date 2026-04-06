switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:

            //Id para Edición
            var Id = 0

            security();

            //Informacion de los Empleados
            function Employed() {

                  //Request Get Datatable
                  axios.get(`${url}/Employed/GetActivo`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    var tablere = $('#tableEmployed').DataTable({

                                          //Agregando datos recibidos a aray data
                                          data: res.data,

                                          //Columnas de las tablas
                                          columns: [
                                                { data: 'name' },
                                                { data: 'position' },
                                                { data: 'departament' }
                                          ],
                                          aLengthMenu: [[5, 10, 25, 50, 100], [5, 10, 25, 50, 100]],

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
                                    $('#tableEmployed tbody').on('click', 'tr', function () {
                                          var data = tablere.row(this).data();

                                          /* Agrega los valores de la BD a los Inputs  */
                                          switch (data.fechaSalida) {
                                                case null || "":
                                                      document.getElementById("State").value = 'Activo';
                                                      break;
                                                default:
                                                      document.getElementById("State").value = 'Inactivo'
                                                      break;
                                          }
                                          document.getElementById("Name").value = data.name
                                          document.getElementById("Position").value = data.position
                                          document.getElementById("Departament").value = data.departament

                                          /* Actualizar Select */
                                          $('#State').selectpicker('refresh');
                                          $('#Departament').selectpicker('refresh');
                                          $('#modalEmployed').modal('hide');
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

            /* Listados de Usuarios */
            function UserList() {
                  //Request Get Datatable
                  axios.get(`${url}/Register/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    var table = $('#table').DataTable({
                                          //Agregando datos recibidos a aray data
                                          data: res.data,
                                          //Columnas de las tablas
                                          columns: [
                                                { data: 'nameInstitution' },
                                                { data: 'name' },
                                                { data: 'position' },
                                                { data: 'departament' },
                                                { data: 'email' },
                                                { data: 'user' },
                                                { data: 'typeUser' },
                                                { data: 'state' },
                                          ],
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

                                    // Al hace click en la fila
                                    $('#table tbody').on('click', 'tr', function () {
                                          var data = table.row(this).data();
                                          Id = data.id
                                          document.getElementById("NameInstitution").value = data.nameInstitution
                                          document.getElementById("Address").value = data.address
                                          document.getElementById("Name").value = data.name
                                          document.getElementById("Position").value = data.position
                                          document.getElementById("Departament").value = data.departament
                                          document.getElementById("Email").value = data.email
                                          document.getElementById("User").value = data.user
                                          document.getElementById("TypeUser").value = ""
                                          changedSelected(data.typeUser)
                                          document.getElementById("State").value = data.state
                                          $('#State').selectpicker('refresh');
                                          $('#Departament').selectpicker('refresh');
                                          $('#TypeUser').selectpicker('refresh');
                                          swal({
                                                title: `Usuario ${data.user} seleccionado`,
                                                text: 'Usuario Seleccionado Correctamente',
                                                icon: `success`,
                                                buttons: false,
                                                timer: 2000

                                          })
                                          window.scrollTo(0, 0)
                                          document.getElementById("add").innerText = 'Editar'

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

            // Lista de Empleados
            function modalEmployed() {
                  $('#modalEmployed').modal('toggle');
            }

            //Limpiar las Casillas
            function clean() {
                  Id = 0
                  document.getElementById("Name").value = ''
                  document.getElementById("Position").value = ''
                  document.getElementById("Departament").value = ''
                  document.getElementById("Email").value = ''
                  document.getElementById("User").value = ''
                  document.getElementById('TypeUser').value = ''
                  document.getElementById("State").value = ''
                  $('#State').selectpicker('refresh');
                  $('#Departament').selectpicker('refresh');
                  $('#TypeUser').selectpicker('refresh');
                  document.getElementById("add").innerText = 'Guardar'
            }

            //Crear Registros de Usuario 
            function createUser() {

                  //waiting unos segundos
                  waiting()

                  //Valores de los Inputs
                  var NameInstitution = document.getElementById("NameInstitution").value;
                  var Address = document.getElementById("Address").value;
                  var Name = document.getElementById("Name").value;
                  var Position = document.getElementById("Position").value;
                  var Departament = document.getElementById("Departament").value;
                  var Email = document.getElementById("Email").value;
                  var User = document.getElementById("User").value;
                  var TypeUser = [];
                  $.each($("#TypeUser option:selected"), function () {
                        TypeUser.push($(this).val());
                  });
                  TypeUser = TypeUser.toString()
                  var State = document.getElementById("State").value;

                  switch (Id, true) {

                        //Estos Campos están Vacíos
                        case NameInstitution == '' || Name == '' || Position == '' || Departament == '' || User == '' || TypeUser == '' || State == '':
                              swal({
                                    title: 'Campos Vacíos',
                                    icon: `warning`,
                              })
                              break;

                        //Usuario intenta modificar su propios datos
                        case User == localStorage.getItem('User'):
                              swal({
                                    title: 'Error de Usuario',
                                    text: 'No puede editar su propio Usuario',
                                    icon: `error`,
                              })
                              clean()
                              break;

                        /* Crear Usuario */
                        case Id == '' || 0:

                              //Get Usuario Existe
                              axios.get(`${url}/Register/UserExist/${User}`, {
                              }).then(function (res) {
                                    if (res.status == 200) {

                                          /* Post de Registro */
                                          swal({
                                                title: ` El Usuario ${User} ya existe`,
                                                icon: `warning`,
                                          })
                                    }

                              }).catch(function (error) {

                                    // Sino existe 
                                    axios.post(`${url}/Register/PostRegister`, {
                                          NameInstitution: NameInstitution,
                                          Address: Address,
                                          Name: Name,
                                          Position: Position,
                                          User: User,
                                          TypeUser: TypeUser,
                                          Departament: Departament,
                                          Email: Email,
                                          State: State
                                    }).then(function (response) {
                                          var RegisterID = response.data
                                          /* Post del Login */
                                          axios.post(`${url}/Login/PostLogin`, {
                                                User: User,
                                                Password: 'N/A',
                                                RegisterID: RegisterID
                                          }).then(function (response) {

                                                /* Get Name */
                                                axios.get(`${url}/Register/GetName/${localStorage.getItem('User')}`, {
                                                })
                                                      .then(function (res) {
                                                            if (res.status == 200) {

                                                                  /* Post de Monitoreo */
                                                                  axios.post(`${url}/RegisterTracking/PostTracking`, {
                                                                        User: localStorage.getItem('User'),
                                                                        NameUser: res.data,
                                                                        RegisterID: RegisterID,
                                                                        Date: new Date()
                                                                  }).then(function (response) {

                                                                        //Alerta de Usuario Correctamente Guardado
                                                                        swal({
                                                                              title: 'Usuario Guardado',
                                                                              text: 'Usuario Guardado Existosamente',
                                                                              icon: `success`,
                                                                              buttons: false,
                                                                              timer: 1000

                                                                        })
                                                                        //Limpiar Inputs
                                                                        clean()

                                                                        //Limpiar Tabla
                                                                        $('#table').empty();
                                                                        $('#table').DataTable().destroy();
                                                                        UserList()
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
                                    }).catch(function (error) {
                                          if (error.response) {
                                                swal({
                                                      title: "Error de Connection",
                                                      text: "Contactarse con Mesa de Ayuda",
                                                      icon: "error",
                                                });
                                          }
                                    });
                              });

                              break;

                        /* Editar el Usuario */
                        case Id != 0:
                              /* Post de Monitoreo */
                              axios.post(`${url}/RegisterTracking/PostTracking`, {
                                    User: localStorage.getItem('User'),
                                    NameUser: localStorage.getItem('User'),
                                    RegisterID: Id,
                                    Date: new Date()
                              }).then(function (response) {
                                    axios.put(`${url}/Register/PutUser/${Id}`, {
                                          ID: Id,
                                          NameInstitution: NameInstitution,
                                          Address: Address,
                                          Name: Name,
                                          Position: Position,
                                          User: User,
                                          TypeUser: TypeUser,
                                          Departament: Departament,
                                          Email: Email,
                                          State: State
                                    }).then(function (response) {
                                          axios.get(`${url}/Login/GetId/${Id}`, {
                                                responseType: 'json'
                                          })
                                                .then(function (res) {
                                                      if (res.status == 200) {
                                                            axios.put(`${url}/Login/PutLogin/${Id}`, {
                                                                  RegisterID: Id,
                                                                  ID: res.data.id,
                                                                  User: User,
                                                                  Password: res.data.password
                                                            }).then(function (response) {

                                                                  //Alerta de Usuario Editado
                                                                  swal({
                                                                        title: 'Usuario Editado',
                                                                        text: 'Usuario Editado Existosamente',
                                                                        icon: `success`,
                                                                        buttons: false,
                                                                        timer: 2000

                                                                  })
                                                                  //Limpiar Inputs
                                                                  clean()

                                                                  //Limpiar Tabla
                                                                  $('#table').empty();
                                                                  $('#table').DataTable().destroy();
                                                                  UserList()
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
            function changedSelected(values) {
                  $.each(values.split(","), function(i,e){
                        $("#TypeUser option[value='" + e + "']").prop("selected", true);
                    });
            }

            //Actualizar Contraseña
            function updatePassword() {

                  //waiting unos segundos
                  waiting()

                  var User = document.getElementById("User").value;

                  if (User == "") {
                        swal({
                              title: "Seleccione el Usuario",
                              icon: "warning",
                              buttons: false
                        })
                  } else {
                        //Alerta de Confirmaciòn
                        swal({
                              title: `¿Seguro desea resetear la Contraseña de ${User}?`,
                              icon: `warning`,
                              buttons: {
                                    cancel: "Cancelar",
                                    Ok: true

                              },
                        })
                              .then((value) => {
                                    switch (value) {

                                          //Si es OK
                                          case "Ok":
                                                axios.get(`${url}/Login/GetId/${Id}`, {
                                                      responseType: 'json'
                                                })
                                                      .then(function (res) {
                                                            if (res.status == 200) {
                                                                  axios.put(`${url}/Login/PutPassword/${Id}`, {
                                                                        RegisterID: Id,
                                                                        ID: res.data.id,
                                                                        User: User,
                                                                        Password: res.data.password
                                                                  }).then(function (response) {

                                                                        //Alerta Contraseña Actualizada
                                                                        swal({
                                                                              title: 'Contraseña Reseteada',
                                                                              text: 'La contraseña ha sido Modificada de manera exitosa',
                                                                              icon: `success`,
                                                                              buttons: false,
                                                                              timer: 2000

                                                                        })

                                                                        //Limpiar Inputs
                                                                        clean()

                                                                        //Refrescar
                                                                        $('#table').empty();
                                                                        $('#table').DataTable().destroy();
                                                                        UserList()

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
                                                      })
                                                break;
                                    }

                              })
                  }
            }

            // Espere unos segundos 
            function waiting() {
                  swal({
                        title: "Espere unos segundos..",
                        text: "No presione nada",
                        icon: "warning",
                        buttons: false
                  });
            }

            function departaments() {
                  var select = document.getElementById("Departament");
                  axios.get(`${url}/Departament/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              var data = res.data;
                              for (var i = 0; i < data.length; i++) {
                                    var opt = data[i].name
                                    var option = document.createElement("option");
                                    option.textContent = opt;
                                    option.value = opt;
                                    select.appendChild(option);
                              }
                              $('#Departament').selectpicker('refresh');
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
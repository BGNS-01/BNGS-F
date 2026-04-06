switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            security()
            var ArrayValues = [];
            var Ids = []
            var IdEmployed = []
            var Id = 0
            var EmployedID = 0
            Departament()

            function Get() {
                  //Request Get Datatable
                  axios.get(`${url}/RHAssign/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              AllData(res.data)
                              if (res.status == 200) {
                                    var table = $('#table').DataTable({

                                          //Agregando datos recibidos a aray data
                                          data: res.data,

                                          //Columnas de las tablas
                                          columns: [

                                                {
                                                      data: null,
                                                      className: "center",
                                                      defaultContent: "<div style=\"text-align: center\"><button data-toggle=\"tooltip\" title=\"Detalles\" data-placement=\"top\" id=\"delete\" class=\"btn btn-danger\">x</button></div>"
                                                },
                                                { data: 'name' },
                                                { data: 'position' },
                                                { data: 'departament' },
                                                { data: 'identityCard' },
                                                { data: 'horary' },
                                                { data: 'user' },
                                                { data: 'date' },
                                          ],
                                          aLengthMenu: [[25, 50, 100], [25, 50, 100]],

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

                                    // Al hace click en la filas
                                    $('#table tbody').on('click', 'button', function () {
                                          var action = this.id;
                                          var data = table.row($(this).parents('tr')).data();
                                          if (action == "delete") {
                                                swal({
                                                      title: `Desea eliminar a Empleado ${data.name}`,
                                                      icon: `warning`,
                                                      buttons: {
                                                            cancel: "Cancelar",
                                                            Ok: true

                                                      },
                                                })
                                                      .then((value) => {
                                                            switch (value) {
                                                                  case "Ok":
                                                                        axios.delete(`${url}/RHAssign/Delete/${data.id}`, {
                                                                        }).then(function (response) {
                                                                              clean()
                                                                              swal({
                                                                                    title: "Participante Eliminado",
                                                                                    icon: "warning",
                                                                                    buttons: false,
                                                                                    time: 3000
                                                                              });
                                                                        })
                                                                        break;
                                                                  default:
                                                                        break;
                                                            }

                                                      });
                                                e.stopPropagation()
                                          }
                                    });
                                    $('#table tbody').on('click', 'tr', function () {
                                          var data = table.row(this).data();
                                          document.getElementById("Input").value = data.input
                                          document.getElementById("Exit").value = data.exit
                                          Id = data.id
                                          EmployedID = data.employedID
                                          $("#modal").modal();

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

            function Departament() {
                  var select = document.getElementById("Departament");
                  removeOptions(select)
                  axios.get(`${url}/Departament/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              var data = res.data;
                              for (var i = 0; i < data.length; i++) {
                                    var opt = data[i].name
                                    var el = document.createElement("option");
                                    el.textContent = opt;
                                    el.value = opt;
                                    select.appendChild(el);
                              }
                              $(`#Departament`).selectpicker('refresh');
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

            function removeOptions(selectElement) {
                  var i, L = selectElement.options.length - 1;
                  for (i = L; i >= 1; i--) {
                        selectElement.remove(i);
                  }
            }

            function selectAll() {
                  var ele = document.getElementsByName('checkbox');
                  if (ele[1].checked == false) {
                        for (var i = 0; i < ele.length; i++) {
                              if (ele[i].type == 'checkbox')
                                    ele[i].checked = true;
                              if (Ids[i] != undefined) {
                                    ArrayValues.push(Ids[i])
                              }
                        }

                  } else {
                        for (var i = 0; i < ele.length; i++) {
                              if (ele[i].type == 'checkbox')
                                    ele[i].checked = false;
                              ArrayValues = []
                        }
                  }
            }

            function selectCheck() {
                  for (var i = 0; i < ArrayValues.length; i++) {
                        if (ArrayValues == []) {

                        }
                        else if (document.getElementById(ArrayValues[i]))
                              document.getElementById(ArrayValues[i]).checked = true;
                  }
            }
            function refreshTable(tableId, urlData) {
                  Ids = []
                  IdEmployed = []
                  axios.get(`${urlData}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              var json = res.data
                              AllData(json)
                              table = $(tableId).dataTable();
                              oSettings = table.fnSettings();

                              table.fnClearTable(this);
                              for (var i = 0; i < json.length; i++) {
                                    table.oApi._fnAddData(oSettings, json[i]);
                              }

                              oSettings.aiDisplay = oSettings.aiDisplayMaster.slice();
                              table.fnDraw();
                              selectCheck()
                        });
            }

            function arrayRemove(arr, value) {
                  return arr.filter(function (ele) {
                        return ele != value;
                  });
            }

            function save() {
                  waiting()
                  var Input = document.getElementById("Input").value
                  var Exit = document.getElementById("Exit").value
                  switch (true) {

                        //Estos Campos están Vacíos
                        case Input == '' || Exit == '':
                              swal({
                                    title: 'Campos Vacíos',
                                    icon: `warning`,
                              })
                              break;

                        default:
                              axios.put(`${url}/RHAssign/Put/${Id}`, {
                                    ID: Id,
                                    Input: Input,
                                    Exit: Exit,
                                    Date: new Date(),
                                    User: localStorage.getItem("User"),
                                    Horary: `${Input}-${Exit}`,
                                    EmployedID: EmployedID
                              }).then(function (response) {
                                    swal({
                                          title: "Empleado Editado",
                                          icon: "success",
                                          buttons: false,
                                          timer: 3000
                                    });
                                    refreshTable('table', `${url}/RHAssign/GetAll`)
                                    $("#modal").modal('hide');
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

            document.getElementById('Departament').addEventListener("change", function (event) {
                  var Departament = document.getElementById('Departament').value
                  if (Departament == "TODOS") refreshTable('table', `${url}/RHAssign/GetAll`)
                  else refreshTable('table', `${url}/RHAssign/GetEmployedSelect/${Departament}`)

            });

            function clean() {
                  document.getElementById('Departament').value = "TODOS"
                  ArrayValues = []
                  Ids = []
                  IdEmployed = []
                  $('#table').empty();
                  $('#table').DataTable().destroy();
                  Get()
                  $('#Departament').selectpicker('refresh');
            }


            function waiting() {
                  swal({
                        title: "Espere unos segundos..",
                        text: "No presione nada",
                        icon: "warning",
                        buttons: false
                  });
            }

            function AllData(data) {
                  for (var i = 0; i < data.length; i++) {
                        Ids.push(data[i].id);
                        IdEmployed.push(data[i].employedID);
                  }

            }

            setInterval(() => {
                  refreshTable('table', `${url}/RHAssign/GetAll`)
            }, 10000);
            break;
}
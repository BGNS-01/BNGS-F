switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            var ArrayValues = [];
            var IdAll = []
            security()
            Departament()

            function Get() {
                  //Request Get Datatable
                  axios.get(`${url}/RHAssign/GetEmployed`, {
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
                                                      render: function (data, type, row) {
                                                            return '<input data-toggle= "tooltip" type="checkbox" data-placement="top" name="checkbox" id="' + data.id + '"/>'
                                                      },
                                                      "targets": -1,
                                                },
                                                { data: 'name' },
                                                { data: 'position' },
                                                { data: 'departament' },
                                                { data: 'identityCard' },
                                          ],
                                          aLengthMenu: [[-1], ["Todos"]],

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
                                    $('#table tbody').on('click', 'tr', function () {
                                          var data = table.row(this).data();
                                          Photo = document.getElementById('Photo')
                                          Photo.src = ''
                                          axios.get(`${url}/Employed/GetPhoto/${data.identityCard}`, {
                                                responseType: 'json'
                                          })
                                                .then(function (data) {
                                                      Photo.src = data.data.photo;
                                                })
                                          document.getElementById('TypeEmployed1').value = data.typeEmployed
                                          document.getElementById('TypePaysheet1').value = data.typePaysheet
                                          document.getElementById('DateOfBirth1').value = data.dateOfBirth
                                          document.getElementById('OtherInstitutions1').value = data.otherInstitutions
                                          document.getElementById('TimeStatus1').value = data.timeStatus
                                          document.getElementById('City1').value = data.city
                                          document.getElementById('Address1').value = data.address
                                          document.getElementById('Telephone1').value = data.telephone
                                          document.getElementById('Phone1').value = data.phone
                                          document.getElementById('Email1').value = data.email
                                          document.getElementById('CivilStatus1').value = data.civilStatus
                                          document.getElementById('Children1').value = data.children
                                          document.getElementById('ActualPosition1').value = data.actualPosition
                                          document.getElementById('AFP1').value = data.afp
                                          document.getElementById('ARS1').value = data.ars
                                          document.getElementById('BloodType1').value = data.bloodType
                                          document.getElementById('MedicalCondition1').value = data.medicalCondition
                                          document.getElementById('Observations1').value = data.observations
                                          document.getElementById('IdentityCard1').value = data.identityCard
                                          document.getElementById('Name1').value = data.name
                                          document.getElementById('Position1').value = data.position
                                          document.getElementById('Salary1').value = data.salary
                                          document.getElementById('Departament1').value = data.departament
                                          document.getElementById('AdmissionDate1').value = data.admissionDate
                                          document.getElementById('StateR').value = data.state
                                          document.getElementById('AdmissionDate2R').value = data.admissionDate2
                                          document.getElementById('DepartureDate2R').value = data.departureDate2
                                          $("#detailsEmployed").modal();

                                          e.stopPropagation()
                                    });

                                    $('#table tbody').on('click', 'input', function () {
                                          var action = this.name;
                                          var data = table.row($(this).parents('tr')).data();
                                          if (action == 'checkbox') {
                                                const IdConfirm = ArrayValues.find(element => element == data.id)
                                                if (IdConfirm == data.id) {
                                                      ArrayValues = arrayRemove(ArrayValues, data.id)
                                                } else {
                                                      ArrayValues.push(data.id)
                                                      console.log(ArrayValues)
                                                }
                                          }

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
                              if (ele[i].type == 'checkbox') {
                                    ele[i].checked = true;
                                    if (IdAll[i] != undefined) {
                                          ArrayValues.push(IdAll[i])
                                    }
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
                  IdAll = []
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
                  console.log(ArrayValues)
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
                              for (var i = 0; i < ArrayValues.length; i++) {
                                    var amount = 1;
                                    axios.post(`${url}/RHAssign/Post`, {
                                          Input: Input,
                                          Exit: Exit,
                                          User: localStorage.getItem("User"),
                                          Date: new Date(),
                                          Horary: `${Input}-${Exit}`,
                                          EmployedID: ArrayValues[i]
                                    }).then(function (response) {
                                          amount++
                                          if (ArrayValues.length == amount || ArrayValues.length == 1) {
                                                window.location.replace('/view/BNGS/RRHH/ListAssign.html')
                                          }
                                    }).catch(function (error) {
                                    });
                              }

                              break;

                  }
            }

            document.getElementById('Departament').addEventListener("change", function (event) {
                  var Departament = document.getElementById('Departament').value
                  if (Departament == "TODOS") refreshTable('table', `${url}/RHAssign/GetEmployed`)
                  else refreshTable('table', `${url}/RHAssign/GetDepartament/${Departament}`)

            });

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
                        IdAll.push(data[i].id);
                  }
            }

            break;
}
switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            var Product = []
            var ProductID = 0
            var DepartamentID = 0
            var Amount = []

            security()
            Lista("DepartamentID", "Departament")

            function Get() {
                  axios.get(`${url}/MYProduct/GetAll`, {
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
                                                      data: 'id',
                                                      render: function b(data) {
                                                            return '<input data-toggle="tooltip" type="checkbox" data-placement="top" id="selectName"  class="inputsSelect" name="' + data + '"/>'
                                                      }
                                                },
                                                { data: 'code' },
                                                { data: 'description' },
                                                {
                                                      data: 'stock',
                                                      "searchable": false
                                                },
                                          ],
                                          aLengthMenu: [[-1], ["Todos"]],
                                          fixedHeader: true,

                                          //Cambiando el Lenguaje por defecto a Español
                                          language: {
                                                "sProcessing": "Procesando...",
                                                "sLengthMenu": "",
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
                                    if (Product.length != 0) {
                                          for (var i = 0; i < Product.length; i++) {
                                                var ProductId = document.getElementsByName(Product[i])[0]
                                                ProductId.setAttribute('checked', true)
                                          }
                                    }
                                    $('#table tbody').on('click', 'input', function () {
                                          var action = this.id
                                          var data = table.row($(this).parents('tr')).data();
                                          if (action == "selectName") {
                                                const IdConfirm = Product.find(element => element == data.id)
                                                const Position = Product.indexOf(element => element == data.id)
                                                if (IdConfirm == data.id) {
                                                      Product = arrayRemove(Product, data.id)
                                                      Amount.splice(Position, 1)
                                                      document.getElementById(data.id).remove(0)
                                                } else {
                                                      ProductID = 0
                                                      ProductID = data.id
                                                      $("#modalAmount").modal();
                                                      document.getElementById("Stock").value = data.stock
                                                }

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

                  var Code = 0
                  var Type = document.getElementById("Type").value
                  var No_conduce = +document.getElementById("No_conduce").value
                  var DateAlmacen = document.getElementById("DateAlmacen").value
                  var DepartamentID = document.getElementById("DepartamentID").value
                  var User = localStorage.getItem("User")
                  var DateCreate = new Date()
                  var RDate = new Date()

                  switch (true) {
                        case Type == "E":
                              if (No_conduce == "" || Type == "" || DateAlmacen == "") {
                                    swal({
                                          title: "Campo Vacío",
                                          text: "Debe rellenar los Campos Vacíos para continuar",
                                          icon: "warning",
                                    });
                              }
                              else {

                                    axios.get(`${url}/MYEntries/LastCode`, {
                                          responseType: 'json'
                                    })
                                          .then(function (res) {
                                                Code = res.data
                                                for (var i = 0; i < Product.length; i++) {
                                                      axios.post(`${url}/MYEntries/Post`, {
                                                            No_conduce: No_conduce,
                                                            DateAlmacen: DateAlmacen,
                                                            Code: +Code,
                                                            User: User,
                                                            Date: RDate,
                                                            DateCreate: DateCreate,
                                                            Justify: "",
                                                            Amount: +Amount[i],
                                                            ProductID: +Product[i],
                                                      }).then(function (response) {
                                                            waiting()
                                                            if (Product.length == i) {
                                                                  window.location.replace('/view/BNGS/MY/List.html')
                                                            }
                                                      }).catch(function (error) {
                                                            waiting()
                                                            if (Product.length == i) {
                                                                  window.location.replace('/view/BNGS/MY/List.html')
                                                            }
                                                      });
                                                }
                                          })

                              }
                              break;
                        case Type == "S":
                              if (DepartamentID == "") {
                                    swal({
                                          title: "Campo Vacío",
                                          text: "Debe rellenar los Campos Vacíos para continuar",
                                          icon: "warning",
                                    });
                              }
                              else {
                                    axios.get(`${url}/MYExit/BillCode`, {
                                          responseType: 'json'
                                    })
                                          .then(function (res) {
                                                Code = res.data
                                                for (var i = 0; i < Product.length; i++) {
                                                      axios.post(`${url}/MYExit/Post`, {
                                                            DepartamentID: +DepartamentID,
                                                            Code: +Code,
                                                            BillCode: "SL" + Code,
                                                            User: User,
                                                            Date: RDate,
                                                            DateCreate: DateCreate,
                                                            Amount: +Amount[i],
                                                            ProductID: +Product[i],
                                                      }).then(function (response) {
                                                            waiting()
                                                            if (Product.length == i) {
                                                                  generatePDF("SL" + Code, response.data)
                                                                  window.location.replace('/view/BNGS/MY/List.html')
                                                            }
                                                      }).catch(function (error) {
                                                            waiting()
                                                            if (Product.length == i) {
                                                                  window.location.replace('/view/BNGS/MY/List.html')
                                                            }
                                                      });
                                                }
                                          })

                              }
                              break;

                  }
            }

            break;
}
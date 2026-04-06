switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            // Seguridad
            securityOfferer()

            //Buscar Lote
            function search() {

                  //Espere unos segundos
                  waiting()


                  axios.get(`${url}/Product/GetPO/${document.getElementById('Ticket').value}/${document.getElementById('No').value}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              var listaNames = res.data;
                              var tablaLl = "";
                              for (var i = 0; i < listaNames.length; i++) {

                                    var valorInicial = Intl.NumberFormat().format(listaNames[i].initialV)
                                    var valorFinal = Intl.NumberFormat().format(listaNames[i].finalV)
                                    var percent1 = Intl.NumberFormat().format(listaNames[i].percent1)
                                    var percent2 = Intl.NumberFormat().format(listaNames[i].percent2)

                                    tablaLl += "<tbody><tr><td>" + listaNames[i].noLot +
                                          "</td><td>" + listaNames[i].description +
                                          "</td><td>" + listaNames[i].ubication +
                                          "</td><td>" + valorInicial +
                                          "</td><td>" + valorFinal + "</td><td>" + percent1 + "</td><td>" + percent2 +
                                          "</td><td>" + listaNames[i].color + "</td><td>" + listaNames[i].time +
                                          "</td><td>" + listaNames[i].origin +
                                          "</td></tr></tbody>";
                              }
                              swal({
                                    title: `Lotes Encontrados`,
                                    icon: `success`,
                                    buttons: false,
                                    timer: 1000
                              })
                              document.getElementById('table').innerHTML = tablaLl

                        })
                        .catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "No Remate",
                                          text: "Este Oferente no ha rematado",
                                          icon: "error"
                                    });
                                    document.getElementById('table').innerHTML = ''

                              }
                        });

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

            //Enter
            document.getElementById('Ticket').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        search()
                  }
            });

            document.getElementById('No').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        search()
                  }
            });

            document.getElementById('Ticket').addEventListener("keyup", function (event) {
                  axios.get(`${url}/Offerer/GetATicket/${document.getElementById('Ticket').value}/${document.getElementById('No').value}`, {
                  })
                        .then(function (res) {
                              if (res.data != '') {
                                    document.getElementById('Name').value = res.data[0].name
                                    document.getElementById('IdentityCard').value = res.data[0].identityCard
                                    Id = res.data[0].id
                              } else {
                                    document.getElementById('Name').value = 'Ticket No Encontrado'
                                    document.getElementById('IdentityCard').value = 'Ticket No Encontrado'
                              }
                        })
                        .catch(function (error) {
                              if (error.response) {
                              }
                        });
            });

            break;
}
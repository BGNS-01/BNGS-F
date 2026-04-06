function security() {
      axios.get(`${url}/Register/GetState/${localStorage.getItem('User')}`, {
      })
            .then(function (res) {
                  if (res.status == 200) {
                        if (res.data == 'Desvinculado') {
                              localStorage.clear();
                              window.location.replace('/index.html')
                              swal({
                                    title: `Usuario Desvinculado`,
                                    icon: "error"
                              })
                        } else if (res.data == 'Activo') {
                              axios.get(`${url}/Register/GetUser/${localStorage.getItem('User')}`, {
                              })
                                    .then(function (res) {
                                          if (res.status == 200) {
                                                switch (res.data == "C" || res.data.includes("-")) {
                                                      case res.data.includes('^') == true || res.data.includes('&') == true || res.data.includes('$') == true || res.data.includes('#') == true || res.data.includes('@') == true || res.data.includes('!') == true:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR",
                                                                  text: "Comuniquese con el Administrador",
                                                                  icon: "error",
                                                                  buttons: {
                                                                        Ok: true

                                                                  },
                                                            })
                                                                  .then((value) => {
                                                                        switch (value) {
                                                                              case "Ok":
                                                                                    window.location.replace('/index.html')
                                                                                    break;
                                                                              default:
                                                                                    window.location.replace('/index.html')
                                                                                    break;
                                                                        }

                                                                  });
                                                            break;
                                                      case true:
                                                            StatusListVencidos() 
                                                            Get()
                                                            break;
                                                      default:
                                                            swal({
                                                                  title: "ESTE SISTEMA NO LE CORRESPONDE",
                                                                  text: "Comuniquese con el Administrador",
                                                                  icon: "error",
                                                                  buttons: {
                                                                        Ok: true

                                                                  },
                                                            })
                                                                  .then((value) => {
                                                                        switch (value) {
                                                                              case "Ok":
                                                                                    localStorage.clear();
                                                                                    window.location.replace('/index.html')
                                                                                    break;
                                                                              default:
                                                                                    localStorage.clear();
                                                                                    window.location.replace('/index.html')
                                                                                    break;
                                                                        }

                                                                  });
                                                            break;
                                                }
                                          }
                                    })
                        }
                  }
            })
}

function index() {
      axios.get(`${url}/Register/GetState/${localStorage.getItem('User')}`, {
      })
            .then(function (res) {
                  if (res.status == 200) {
                        if (res.data == 'Desvinculado') {
                              localStorage.clear();
                              window.location.replace('/index.html')
                              swal({
                                    title: `Usuario Desvinculado`,
                                    icon: "error"
                              })
                        } else if (res.data == 'Activo') {
                              axios.get(`${url}/Register/GetUser/${localStorage.getItem('User')}`, {
                              })
                                    .then(function (res) {
                                          if (res.status == 200) {
                                                switch (res.data == "C" || res.data.includes("-")) {
                                                      case res.data.includes('^') == true || res.data.includes('&') == true || res.data.includes('$') == true || res.data.includes('#') == true || res.data.includes('@') == true || res.data.includes('!') == true:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR",
                                                                  text: "Comuniquese con el Administrador",
                                                                  icon: "error",
                                                                  buttons: {
                                                                        Ok: true

                                                                  },
                                                            })
                                                                  .then((value) => {
                                                                        switch (value) {
                                                                              case "Ok":
                                                                                    window.location.replace('/index.html')
                                                                                    break;
                                                                              default:
                                                                                    window.location.replace('/index.html')
                                                                                    break;
                                                                        }

                                                                  });
                                                            break;
                                                      case true:
                                                            Notificar()
                                                            StatusListVencidos() 
                                                            Get()
                                                            GetValuArr()
                                                            break;
                                                      default:
                                                            swal({
                                                                  title: "ESTE SISTEMA NO LE CORRESPONDE",
                                                                  text: "Comuniquese con el Administrador",
                                                                  icon: "error",
                                                                  buttons: {
                                                                        Ok: true

                                                                  },
                                                            })
                                                                  .then((value) => {
                                                                        switch (value) {
                                                                              case "Ok":
                                                                                    localStorage.clear();
                                                                                    window.location.replace('/index.html')
                                                                                    break;
                                                                              default:
                                                                                    localStorage.clear();
                                                                                    window.location.replace('/index.html')
                                                                                    break;
                                                                        }

                                                                  });
                                                            break;
                                                }
                                          }
                                    })
                        }
                  }
            })
}

document.addEventListener("DOMContentLoaded", function () {
      if (!Notification) {
            alert("Las notificaciones no soportan su navegador")
      }

      if (Notification.permission !== "granted") {
            Notification.requestPermission();
      }
})

function Notificar() {
      if (Notification.permission !== "granted") {
            Notification.requestPermission();
      } else {
            axios.get(`${url}/SDGRegister/NotificationApp`, {
                  responseType: 'json'
            })
                  .then(function (res) {
                        var data = res.data
                        for (var i = 0; i < data.length; i++) {
                              var notification = new Notification(`Vencimiento de Proyecto ${data[i].nameProject}`, {
                                    icon: "/images/logo BN.png",
                                    body: `El proyecto ${data[i].nameProject} está por vencerse en 5 días. ${data[i].dateExpiration}`
                              })

                              notification.onclick = function () {
                                    window.open(`/view/CEA/SDG/Update.html?${data[i].id}`)
                              }

                        }
                  })

      }
}

function StatusListVencidos() {

      axios.get(`${url}/SDGRegister/StatusListVencidos`, {
            responseType: 'json'
      })
            .then(function (res) {
                  document.getElementById("alertObservation").innerHTML = `Vencidas ${res.data}`
            })
}

function alertOb(){
      window.open(`/view/CEA/SDG/List.html?Vencido`)
}
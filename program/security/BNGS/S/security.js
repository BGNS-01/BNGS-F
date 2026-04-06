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
                                                debugger
                                                switch (res.data == 'C' || res.data.includes('P1') || res.data.includes('SP1') || res.data.includes('CS')) {
                                                      case res.data.includes('#') == true || res.data.includes('*') == true || res.data.includes('$') == true || res.data.includes('&') == true || res.data.includes('@') == true || res.data.includes('!') == true:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 1",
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
                                                            Auction()
                                                            GetAll()
                                                            break;
                                                      default:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 2",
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
                                                }
                                          }
                                    })
                        }
                  }
            })
}

function AuctionLot() {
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
                                                switch (res.data == 'C' || res.data.includes('SP1') || res.data.includes('CS')) {
                                                      case res.data.includes('#') == true || res.data.includes('*') == true || res.data.includes('$') == true || res.data.includes('&') == true || res.data.includes('@') == true || res.data.includes('!') == true:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 3",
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
                                                            userConfiguration()
                                                            Auction()
                                                            GetAll(`GetAllUnion`)
                                                            break;
                                                      default:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 4",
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
                                                }
                                          }
                                    })
                        }
                  }
            })
}

function OffererEdition(Ticket, Lot, AuctionD) {
      axios.get(`${url}/Register/GetUser/${localStorage.getItem('User')}`, {
      })
            .then(function (res) {
                  if (res.status == 200) {
                        switch (res.data == 'C') {
                              case res.data.includes('#') == true || res.data.includes('*') == true || res.data.includes('$') == true || res.data.includes('&') == true || res.data.includes('@') == true || res.data.includes('!') == true:
                                    swal({
                                          title: "NO POSEE PERMISO DE ADMINISTRADOR 5",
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
                                    userConfiguration()
                                    editOfferer(Ticket, Lot, AuctionD)
                                    break;
                              default:
                                    swal({
                                          title: "NO POSEE PERMISO DE ADMINISTRADOR 6",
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

                        }
                  }
            })
}

function securityOfferer() {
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
                                                switch (res.data == 'C' || res.data.includes('P1')) {
                                                      case res.data.includes('#') == true || res.data.includes('*') == true || res.data.includes('$') == true || res.data.includes('&') == true || res.data.includes('@') == true || res.data.includes('!') == true:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 7",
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
                                                            userConfiguration()
                                                            Auction()
                                                            break;
                                                      default:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 8",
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
                                                }
                                          }
                                    })
                        }
                  }
            })
}

function ListAuction() {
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
                                                switch (res.data == 'C' || res.data.includes('SP1') || res.data.includes('CS')) {
                                                      case res.data.includes('#') == true || res.data.includes('*') == true || res.data.includes('$') == true || res.data.includes('&') == true || res.data.includes('@') == true || res.data.includes('!') == true:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 9",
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
                                                            userConfiguration()
                                                            GetAll()
                                                            break;
                                                      default:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 10",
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
                                                }
                                          }
                                    })
                        }
                  }
            })
}

function LastAuction() {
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
                                                switch (res.data == 'C' || res.data.includes('CS')) {
                                                      case true:
                                                            userConfiguration()
                                                            Last()
                                                            agregar()
                                                            break;
                                                      case res.data.includes('#') == true || res.data.includes('*') == true || res.data.includes('$') == true || res.data.includes('&') == true || res.data.includes('@') == true || res.data.includes('!') == true:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 11",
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
                                                      default:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 12",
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
                                                }
                                          }
                                    })
                        }
                  }
            })
}

function LastProduct() {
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
                                                switch (res.data == 'C' || res.data.includes('SP1') || res.data.includes('CS')) {
                                                      case res.data.includes('#') == true || res.data.includes('*') == true || res.data.includes('$') == true || res.data.includes('&') == true || res.data.includes('@') == true || res.data.includes('!') == true:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 13",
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
                                                            userConfiguration()
                                                            AuctionProduct()
                                                            Classification()
                                                            break;
                                                      default:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 14",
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
                                                }
                                          }
                                    })
                        }
                  }
            })
}

function LastOfferer() {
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
                                                switch (res.data == 'C' || res.data.includes('P1')) {
                                                      case res.data.includes('#') == true || res.data.includes('*') == true || res.data.includes('$') == true || res.data.includes('&') == true || res.data.includes('@') == true || res.data.includes('!') == true:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 15",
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
                                                            userConfiguration()
                                                            subastaOferente()
                                                            break;
                                                      default:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 16",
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
                                                }
                                          }
                                    })
                        }
                  }
            })
}

function presentation() {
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
                                                switch (res.data == 'C' || res.data.includes('SP1') || res.data.includes('CS')) {
                                                      case res.data.includes('#') == true || res.data.includes('*') == true || res.data.includes('$') == true || res.data.includes('&') == true || res.data.includes('@') == true || res.data.includes('!') == true:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 17",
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
                                                            userConfiguration()
                                                            Auction()
                                                            break;
                                                      default:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 18",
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
                                                }
                                          }
                                    })
                        }
                  }
            })
}

function Auction() {
      axios.get(url + '/Auction/GetLast', {
            responseType: 'json'
      })
            .then(function (res) {
                  if (res.status == 200) {
                        document.getElementById('StateAuction').value = res.data.state
                        document.getElementById('AuctionReal').value = res.data.no
                        document.getElementById('No').value = res.data.no
                  }
            })
}
function ListIventory() {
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
                                                switch (res.data == 'C' || res.data.includes('P1')) {
                                                      case res.data.includes('#') == true || res.data.includes('*') == true || res.data.includes('$') == true || res.data.includes('&') == true || res.data.includes('@') == true || res.data.includes('!') == true:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 19",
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
                                                            axios.get(url + '/Auction/GetLast', {
                                                                  responseType: 'json'
                                                            })
                                                                  .then(function (res) {
                                                                        if (res.status == 200) {
                                                                              document.getElementById('No').value = res.data.no
                                                                              GetAll()
                                                                        }
                                                                  })
                                                            break;
                                                      default:
                                                            swal({
                                                                  title: "NO POSEE PERMISO DE ADMINISTRADOR 20",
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
                                                }
                                          }
                                    })
                        }
                  }
            })
}



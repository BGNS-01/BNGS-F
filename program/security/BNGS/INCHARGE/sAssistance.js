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
                              axios.get(`${url}/Register/GetUserAll/${localStorage.getItem('User')}`, {
                              })
                                    .then(function (res) {
                                          if (res.status == 200) {
                                                switch (res.data.typeUser.includes('C') || res.data.typeUser.includes('WW')) {
                                                      case true:
                                                            if (res.data.departament != 'DIRECCIÓN GENERAL') {
                                                                  document.getElementById("ControlAssistance").hidden = true
                                                            } else {
                                                                  document.getElementById("ControlAssistance").hidden = false
                                                            }

                                                            userConfiguration()
                                                            Get(res.data.departament)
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



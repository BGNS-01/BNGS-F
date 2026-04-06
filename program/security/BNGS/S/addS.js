function AuctionOfferer() {
      axios.get(url + '/Auction/GetLast', {
            responseType: 'json'
      })
            .then(function (res) {
                  if (res.status == 200) {
                        document.getElementById('StateAuction').value = res.data.state
                        document.getElementById('AuctionReal').value = res.data.no
                        if (res.data.state == 'Apertura') {
                              document.getElementById('No').value = res.data.no
                              last(res.data.no)
                        } else if (res.data.state == 'Cierre') {
                              document.getElementById('No').value = res.data.no
                              swal({
                                    title: 'Subasta Cerrada',
                                    text: 'No podrá guardar los datos del Oferente a la Subasta ' + res.data.no + '. Introducir otro No. de Subasta',
                                    icon: `warning`,
                                    buttons: false,
                                    timer: 5000

                              })
                              last(res.data.no)
                        }
                  }
            })
}

function AuctionProduct() {
      axios.get(url + '/Auction/GetLast', {
            responseType: 'json'
      })
            .then(function (res) {
                  if (res.status == 200) {
                        document.getElementById('StateAuction').value = res.data.state
                        document.getElementById('AuctionReal').value = res.data.no
                        if (res.data.state == 'Apertura') {
                              document.getElementById('No').value = res.data.no
                              last(res.data.no)
                        } else if (res.data.state == 'Cierre') {
                              document.getElementById('No').value = res.data.no
                              last(res.data.no)
                              swal({
                                    title: 'Subasta Cerrada',
                                    text: 'No podrá guardar los datos del Oferente a la Subasta ' + res.data.no + '. Introducir otro No. de Subasta',
                                    icon: `warning`,
                                    buttons: false,
                                    timer: 5000

                              })
                        }
                  }
            })
}

function add() {
      axios.get(`${url}/Auction/GetAuction/${document.getElementById('No').value}`, {
            responseType: 'json'
      })
            .then(function (res) {
                  if(res.data == ""){
                        swal({
                              title: "Subasta Inexistente",
                              text: "El Sistema identificará automaticamente la Subasta Correcta",
                              icon: "warning",
                        });

                  }else{
                        document.getElementById('StateAuction').value = res.data.state
                        document.getElementById('AuctionReal').value = res.data.no
                        if (res.data.state == 'Apertura') {
                              saveData()
                        } else if (res.data.state == 'Cierre') {
                              swal({
                                    title: 'Subasta Cerrada',
                                    text: 'No podrá guardar los datos de este Oferente a la Subasta ' + res.data.no,
                                    icon: `warning`,
                                    buttons: false,
                                    timer: 3000

                              })
                        }
                  }
            }).catch(function (error) {
                  if (error.response) {
                        swal({
                              title: "Subasta no Existe",
                              text: "Esta Subasta es Inexistente",
                              icon: "warning",
                        });
                  }
            });
}
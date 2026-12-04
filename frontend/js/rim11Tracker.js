window.Rim11Tracker = (() => {
  const CIRCUITS = {"por_vencedora":{"id":"por_vencedora","label":"Por La Vencedora","shortLabel":"Vía La Vencedora","color":"#0f766e","distanceKm":15.19,"durationMin":34,"stops":[{"id":"terminal-de-tupungato-salida","index":0,"name":"Terminal de Tupungato (Salida)","type":"terminal","lat":-33.366143,"lng":-69.147846,"distKm":0.0,"offsetMin":0},{"id":"las-heras-y-mitre","index":1,"name":"Las Heras y Mitre","type":"parada","lat":-33.368486,"lng":-69.148876,"distKm":0.31,"offsetMin":1},{"id":"las-heras-y-francisco-lemos","index":2,"name":"Las Heras y Francisco Lemos","type":"parada","lat":-33.37101,"lng":-69.150564,"distKm":0.65,"offsetMin":2},{"id":"ubilla-sur-cruzando-las-heras","index":3,"name":"Ubilla Sur cruzando Las Heras","type":"parada","lat":-33.375007,"lng":-69.152569,"distKm":1.17,"offsetMin":4},{"id":"julio-a-roca-y-fortunato-rios-ida","index":4,"name":"Julio A. Roca y Fortunato Ríos (Ida)","type":"garita","lat":-33.376942,"lng":-69.156858,"distKm":1.64,"offsetMin":5},{"id":"julio-argentino-roca-y-los-cuarteles","index":5,"name":"Julio Argentino Roca y Los Cuarteles","type":"parada","lat":-33.378387,"lng":-69.1595,"distKm":1.93,"offsetMin":5},{"id":"julio-argentino-roca-y-c-independencia","index":6,"name":"Julio Argentino Roca y C. Independencia","type":"parada","lat":-33.380915,"lng":-69.163127,"distKm":2.37,"offsetMin":6},{"id":"julio-argentino-roca-y-la-vencedora","index":7,"name":"Julio Argentino Roca y La Vencedora","type":"parada","lat":-33.385607,"lng":-69.165086,"distKm":2.92,"offsetMin":7},{"id":"la-vencedora-y-julio-argentino-roca","index":8,"name":"La Vencedora y Julio Argentino Roca","type":"parada","lat":-33.386359,"lng":-69.166255,"distKm":3.08,"offsetMin":7},{"id":"la-vencedora-y-la-estancia","index":9,"name":"La Vencedora y La Estancia","type":"garita","lat":-33.387775,"lng":-69.19097,"distKm":5.43,"offsetMin":12},{"id":"la-estancia-y-la-vencedora","index":10,"name":"La Estancia y La Vencedora","type":"parada","lat":-33.387634,"lng":-69.191299,"distKm":5.49,"offsetMin":12},{"id":"la-estancia-y-portal-de-gualtallary","index":11,"name":"La Estancia y Portal de Gualtallary","type":"garita","lat":-33.388337,"lng":-69.19403,"distKm":5.75,"offsetMin":13},{"id":"la-costa-s-n","index":12,"name":"La Costa s/n","type":"parada","lat":-33.383469,"lng":-69.187021,"distKm":6.66,"offsetMin":15},{"id":"la-costa-frente-a-escuela-hermenegildo-hidalgo","index":13,"name":"La Costa frente a Escuela Hermenegildo Hidalgo","type":"garita","lat":-33.379304,"lng":-69.186526,"distKm":7.13,"offsetMin":16},{"id":"la-costa-y-los-cuarteles","index":14,"name":"La Costa y Los Cuarteles","type":"parada","lat":-33.366636,"lng":-69.183834,"distKm":8.57,"offsetMin":18},{"id":"los-cuarteles-y-la-costa","index":15,"name":"Los Cuarteles y La Costa","type":"garita","lat":-33.366515,"lng":-69.183536,"distKm":8.61,"offsetMin":19},{"id":"julio-a-roca-y-fortunato-rios-regreso","index":16,"name":"Julio A. Roca y Fortunato Ríos (Regreso)","type":"garita","lat":-33.377183,"lng":-69.157031,"distKm":11.62,"offsetMin":24},{"id":"julio-argentino-roca-y-ubilla-sur","index":17,"name":"Julio Argentino Roca y Ubilla Sur","type":"parada","lat":-33.375041,"lng":-69.15323,"distKm":12.04,"offsetMin":25},{"id":"ubilla-sur-y-almte-brown","index":18,"name":"Ubilla Sur y Almte. Brown","type":"parada","lat":-33.375749,"lng":-69.151648,"distKm":12.23,"offsetMin":25},{"id":"g-marconi-y-liniers","index":19,"name":"G. Marconi y Liniers","type":"parada","lat":-33.37719,"lng":-69.14959,"distKm":12.48,"offsetMin":26},{"id":"liniers-y-9-de-julio","index":20,"name":"Liniers y 9 de Julio","type":"parada","lat":-33.374595,"lng":-69.147793,"distKm":12.85,"offsetMin":27},{"id":"liniers-y-dr-ernesto-mathons","index":21,"name":"Liniers y Dr. Ernesto Mathons","type":"parada","lat":-33.372595,"lng":-69.14678,"distKm":13.09,"offsetMin":28},{"id":"liniers-y-laprida","index":22,"name":"Liniers y Laprida","type":"garita","lat":-33.37115,"lng":-69.146077,"distKm":13.27,"offsetMin":29},{"id":"liniers-y-rp88","index":23,"name":"Liniers y RP88","type":"garita","lat":-33.36365,"lng":-69.142285,"distKm":14.17,"offsetMin":31},{"id":"av-correa-y-las-heras","index":24,"name":"Av. Correa y Las Heras","type":"garita","lat":-33.361915,"lng":-69.144945,"distKm":14.62,"offsetMin":32},{"id":"las-heras-y-monsenor-fernandez","index":25,"name":"Las Heras y Monseñor Fernández","type":"parada","lat":-33.363535,"lng":-69.146382,"distKm":14.86,"offsetMin":33},{"id":"terminal-de-tupungato-llegada","index":26,"name":"Terminal de Tupungato (Llegada)","type":"terminal","lat":-33.366143,"lng":-69.147846,"distKm":15.19,"offsetMin":34}],"polyline":[[-33.36617,-69.14776],[-33.36636,-69.14785],[-33.36645,-69.14775],[-33.36659,-69.14782],[-33.36678,-69.14791],[-33.36697,-69.14801],[-33.36766,-69.14833],[-33.36777,-69.14839],[-33.36862,-69.14876],[-33.36852,-69.14891],[-33.36862,-69.14876],[-33.3697,-69.14979],[-33.37019,-69.15024],[-33.37024,-69.15028],[-33.3703,-69.1503],[-33.37039,-69.15032],[-33.37103,-69.15044],[-33.37117,-69.15047],[-33.37148,-69.15053],[-33.37164,-69.15056],[-33.37173,-69.15058],[-33.37181,-69.15061],[-33.37222,-69.15081],[-33.37322,-69.15131],[-33.37422,-69.15181],[-33.3749,-69.15215],[-33.37495,-69.15219],[-33.37499,-69.15221],[-33.37515,-69.15236],[-33.37522,-69.15245],[-33.37513,-69.15259],[-33.37509,-69.15264],[-33.37493,-69.15291],[-33.37492,-69.15302],[-33.37496,-69.15314],[-33.37525,-69.15349],[-33.37538,-69.15366],[-33.37552,-69.15391],[-33.37599,-69.15482],[-33.376,-69.15484],[-33.37652,-69.15583],[-33.37703,-69.15679],[-33.37711,-69.15693],[-33.37748,-69.15765],[-33.37829,-69.15915],[-33.37846,-69.15944],[-33.37846,-69.15944],[-33.37853,-69.15953],[-33.37866,-69.15971],[-33.3789,-69.15993],[-33.37897,-69.15999],[-33.37921,-69.16024],[-33.37936,-69.16042],[-33.37946,-69.16056],[-33.38034,-69.16229],[-33.38053,-69.16258],[-33.38075,-69.16283],[-33.38098,-69.16303],[-33.38099,-69.16304],[-33.38128,-69.16321],[-33.38159,-69.16335],[-33.3837,-69.16414],[-33.38405,-69.16429],[-33.38453,-69.16452],[-33.38514,-69.16479],[-33.38563,-69.16501],[-33.38577,-69.16507],[-33.38602,-69.1652],[-33.38622,-69.16532],[-33.38633,-69.16545],[-33.38638,-69.16562],[-33.38644,-69.16624],[-33.38662,-69.16796],[-33.38688,-69.17078],[-33.3869,-69.17093],[-33.38694,-69.17145],[-33.387,-69.17215],[-33.38721,-69.17452],[-33.38731,-69.17551],[-33.38741,-69.17668],[-33.38767,-69.1796],[-33.38773,-69.18064],[-33.38785,-69.18211],[-33.38796,-69.18376],[-33.388,-69.18494],[-33.38817,-69.18772],[-33.3883,-69.19049],[-33.38828,-69.19062],[-33.38823,-69.19072],[-33.38816,-69.19078],[-33.38776,-69.19091],[-33.38751,-69.19099],[-33.3876,-69.19131],[-33.38817,-69.19347],[-33.38832,-69.19403],[-33.38817,-69.19347],[-33.38751,-69.19099],[-33.38744,-69.19081],[-33.38684,-69.18937],[-33.3867,-69.1891],[-33.38663,-69.18897],[-33.38654,-69.18886],[-33.38577,-69.18841],[-33.38422,-69.18755],[-33.38392,-69.18732],[-33.38362,-69.18714],[-33.38356,-69.18711],[-33.38346,-69.18708],[-33.38338,-69.18705],[-33.3818,-69.18662],[-33.3816,-69.18659],[-33.38135,-69.18658],[-33.37954,-69.18657],[-33.3793,-69.18655],[-33.37918,-69.18654],[-33.37867,-69.1865],[-33.37799,-69.18643],[-33.37769,-69.18636],[-33.37738,-69.18627],[-33.37684,-69.18605],[-33.37541,-69.18539],[-33.37526,-69.18534],[-33.37509,-69.18533],[-33.37434,-69.18534],[-33.37335,-69.18537],[-33.37233,-69.18543],[-33.372,-69.18545],[-33.37156,-69.18546],[-33.37126,-69.18544],[-33.37094,-69.18542],[-33.37047,-69.1853],[-33.36969,-69.18504],[-33.36914,-69.18485],[-33.36856,-69.18476],[-33.3683,-69.18469],[-33.36774,-69.18436],[-33.36663,-69.18384],[-33.36649,-69.18377],[-33.36657,-69.18357],[-33.36661,-69.18348],[-33.36686,-69.18296],[-33.36708,-69.18247],[-33.36714,-69.18229],[-33.36717,-69.18219],[-33.36723,-69.18196],[-33.36737,-69.18137],[-33.3675,-69.18083],[-33.36764,-69.18032],[-33.36768,-69.18016],[-33.36789,-69.17958],[-33.36842,-69.17863],[-33.36849,-69.17845],[-33.36853,-69.17826],[-33.36895,-69.17375],[-33.36905,-69.17338],[-33.36915,-69.17311],[-33.36929,-69.1729],[-33.37289,-69.16891],[-33.37425,-69.16742],[-33.37562,-69.16585],[-33.37749,-69.16367],[-33.37769,-69.16335],[-33.37785,-69.163],[-33.37803,-69.16233],[-33.3782,-69.16157],[-33.3782,-69.16147],[-33.37818,-69.16103],[-33.37819,-69.1606],[-33.37821,-69.1604],[-33.37829,-69.16026],[-33.37866,-69.15971],[-33.37853,-69.15953],[-33.37846,-69.15944],[-33.37829,-69.15915],[-33.37748,-69.15765],[-33.37717,-69.15704],[-33.37711,-69.15693],[-33.37652,-69.15583],[-33.376,-69.15484],[-33.37599,-69.15482],[-33.37552,-69.15391],[-33.37538,-69.15366],[-33.37525,-69.15349],[-33.37504,-69.15323],[-33.37496,-69.15314],[-33.37492,-69.15302],[-33.37493,-69.15291],[-33.37513,-69.15259],[-33.37522,-69.15245],[-33.37573,-69.15164],[-33.37586,-69.15144],[-33.37652,-69.15047],[-33.37703,-69.14977],[-33.37712,-69.14961],[-33.37715,-69.14956],[-33.37724,-69.14938],[-33.37734,-69.1491],[-33.37727,-69.14907],[-33.37711,-69.14898],[-33.37705,-69.14896],[-33.37549,-69.1482],[-33.3746,-69.14777],[-33.37448,-69.14771],[-33.37347,-69.14721],[-33.37297,-69.14697],[-33.37259,-69.14678],[-33.37247,-69.14672],[-33.37152,-69.14627],[-33.37114,-69.14609],[-33.37045,-69.14577],[-33.36942,-69.14527],[-33.36828,-69.1447],[-33.36714,-69.14414],[-33.36604,-69.14357],[-33.36497,-69.14302],[-33.36389,-69.14245],[-33.36364,-69.14233],[-33.36342,-69.14223],[-33.36375,-69.14307],[-33.36379,-69.14329],[-33.36379,-69.14336],[-33.36378,-69.14343],[-33.36377,-69.14353],[-33.36374,-69.14356],[-33.36372,-69.14358],[-33.3637,-69.14362],[-33.36369,-69.14366],[-33.36368,-69.1437],[-33.36368,-69.14372],[-33.36361,-69.14381],[-33.36357,-69.14386],[-33.3635,-69.14392],[-33.36273,-69.14446],[-33.3616,-69.14524],[-33.36167,-69.14529],[-33.36179,-69.14536],[-33.36209,-69.14552],[-33.36253,-69.14575],[-33.36257,-69.14576],[-33.36261,-69.14578],[-33.36303,-69.146],[-33.36346,-69.14622],[-33.36357,-69.14628],[-33.36376,-69.14638],[-33.36486,-69.14694],[-33.36593,-69.1475],[-33.36606,-69.14756],[-33.36605,-69.1477],[-33.36617,-69.14776]]},"por_rim11":{"id":"por_rim11","label":"Por RIM 11","shortLabel":"Vía RIM 11","color":"#2563eb","distanceKm":15.28,"durationMin":34,"stops":[{"id":"terminal-de-tupungato-salida","index":0,"name":"Terminal de Tupungato (Salida)","type":"terminal","lat":-33.366143,"lng":-69.147846,"distKm":0.0,"offsetMin":0},{"id":"las-heras-y-mitre","index":1,"name":"Las Heras y Mitre","type":"parada","lat":-33.368486,"lng":-69.148876,"distKm":0.31,"offsetMin":1},{"id":"las-heras-y-francisco-lemos","index":2,"name":"Las Heras y Francisco Lemos","type":"parada","lat":-33.37101,"lng":-69.150564,"distKm":0.65,"offsetMin":2},{"id":"ubilla-sur-cruzando-las-heras","index":3,"name":"Ubilla Sur cruzando Las Heras","type":"parada","lat":-33.375007,"lng":-69.152569,"distKm":1.17,"offsetMin":4},{"id":"julio-a-roca-y-fortunato-rios-ida","index":4,"name":"Julio A. Roca y Fortunato Ríos (Ida)","type":"parada","lat":-33.376942,"lng":-69.156858,"distKm":1.64,"offsetMin":5},{"id":"julio-argentino-roca-y-los-cuarteles","index":5,"name":"Julio Argentino Roca y Los Cuarteles","type":"parada","lat":-33.378387,"lng":-69.1595,"distKm":1.93,"offsetMin":5},{"id":"los-cuarteles-y-la-costa","index":6,"name":"Los Cuarteles y La Costa","type":"garita","lat":-33.366515,"lng":-69.183536,"distKm":4.67,"offsetMin":10},{"id":"la-costa-y-los-cuarteles","index":7,"name":"La Costa y Los Cuarteles","type":"parada","lat":-33.366636,"lng":-69.183834,"distKm":4.71,"offsetMin":11},{"id":"la-costa-frente-a-escuela-hermenegildo-hidalgo","index":8,"name":"La Costa frente a Escuela Hermenegildo Hidalgo","type":"garita","lat":-33.379304,"lng":-69.186526,"distKm":6.16,"offsetMin":13},{"id":"la-costa-s-n","index":9,"name":"La Costa s/n","type":"parada","lat":-33.383529,"lng":-69.187162,"distKm":6.63,"offsetMin":14},{"id":"la-estancia-y-portal-de-gualtallary","index":10,"name":"La Estancia y Portal de Gualtallary","type":"garita","lat":-33.388337,"lng":-69.19403,"distKm":7.53,"offsetMin":16},{"id":"la-estancia-y-la-vencedora","index":11,"name":"La Estancia y La Vencedora","type":"parada","lat":-33.387634,"lng":-69.191299,"distKm":7.79,"offsetMin":17},{"id":"la-vencedora-y-la-estancia","index":12,"name":"La Vencedora y La Estancia","type":"garita","lat":-33.387775,"lng":-69.19097,"distKm":7.85,"offsetMin":17},{"id":"julio-argentino-roca-y-c-independencia","index":13,"name":"Julio Argentino Roca y C. Independencia","type":"parada","lat":-33.380938,"lng":-69.162947,"distKm":11.02,"offsetMin":23},{"id":"julio-a-roca-y-fortunato-rios-regreso","index":14,"name":"Julio A. Roca y Fortunato Ríos (Regreso)","type":"garita","lat":-33.376942,"lng":-69.156858,"distKm":11.75,"offsetMin":24},{"id":"julio-argentino-roca-y-ubilla-sur","index":15,"name":"Julio Argentino Roca y Ubilla Sur","type":"parada","lat":-33.375056,"lng":-69.153235,"distKm":12.14,"offsetMin":24},{"id":"ubilla-sur-y-almte-brown","index":16,"name":"Ubilla Sur y Almte. Brown","type":"parada","lat":-33.375749,"lng":-69.151648,"distKm":12.33,"offsetMin":25},{"id":"g-marconi-y-liniers","index":17,"name":"G. Marconi y Liniers","type":"parada","lat":-33.37719,"lng":-69.14959,"distKm":12.58,"offsetMin":25},{"id":"liniers-y-9-de-julio","index":18,"name":"Liniers y 9 de Julio","type":"parada","lat":-33.374595,"lng":-69.147793,"distKm":12.95,"offsetMin":27},{"id":"liniers-y-dr-ernesto-mathons","index":19,"name":"Liniers y Dr. Ernesto Mathons","type":"parada","lat":-33.372595,"lng":-69.14678,"distKm":13.19,"offsetMin":28},{"id":"liniers-y-laprida","index":20,"name":"Liniers y Laprida","type":"garita","lat":-33.37115,"lng":-69.146077,"distKm":13.37,"offsetMin":28},{"id":"liniers-y-rp88","index":21,"name":"Liniers y RP88","type":"garita","lat":-33.36365,"lng":-69.142285,"distKm":14.27,"offsetMin":31},{"id":"av-correa-y-las-heras","index":22,"name":"Av. Correa y Las Heras","type":"garita","lat":-33.361915,"lng":-69.144945,"distKm":14.72,"offsetMin":32},{"id":"las-heras-y-monsenor-fernandez","index":23,"name":"Las Heras y Monseñor Fernández","type":"parada","lat":-33.363535,"lng":-69.146382,"distKm":14.96,"offsetMin":33},{"id":"terminal-de-tupungato-llegada","index":24,"name":"Terminal de Tupungato (Llegada)","type":"terminal","lat":-33.366143,"lng":-69.147846,"distKm":15.28,"offsetMin":34}],"polyline":[[-33.36617,-69.14776],[-33.36636,-69.14785],[-33.36645,-69.14775],[-33.36659,-69.14782],[-33.36678,-69.14791],[-33.36697,-69.14801],[-33.36766,-69.14833],[-33.36777,-69.14839],[-33.36862,-69.14876],[-33.36852,-69.14891],[-33.36862,-69.14876],[-33.3697,-69.14979],[-33.37019,-69.15024],[-33.37024,-69.15028],[-33.3703,-69.1503],[-33.37039,-69.15032],[-33.37103,-69.15044],[-33.37117,-69.15047],[-33.37148,-69.15053],[-33.37164,-69.15056],[-33.37173,-69.15058],[-33.37181,-69.15061],[-33.37222,-69.15081],[-33.37322,-69.15131],[-33.37422,-69.15181],[-33.3749,-69.15215],[-33.37495,-69.15219],[-33.37499,-69.15221],[-33.37515,-69.15236],[-33.37522,-69.15245],[-33.37513,-69.15259],[-33.37509,-69.15264],[-33.37493,-69.15291],[-33.37492,-69.15302],[-33.37496,-69.15314],[-33.37525,-69.15349],[-33.37538,-69.15366],[-33.37552,-69.15391],[-33.37599,-69.15482],[-33.376,-69.15484],[-33.37652,-69.15583],[-33.37703,-69.15679],[-33.37711,-69.15693],[-33.37748,-69.15765],[-33.37829,-69.15915],[-33.37846,-69.15944],[-33.37846,-69.15944],[-33.37853,-69.15953],[-33.37866,-69.15971],[-33.37829,-69.16026],[-33.37821,-69.1604],[-33.37819,-69.1606],[-33.37818,-69.16103],[-33.3782,-69.16147],[-33.3782,-69.16157],[-33.37803,-69.16233],[-33.37785,-69.163],[-33.37769,-69.16335],[-33.37749,-69.16367],[-33.37562,-69.16585],[-33.37425,-69.16742],[-33.37289,-69.16891],[-33.36929,-69.1729],[-33.36915,-69.17311],[-33.36905,-69.17338],[-33.36895,-69.17375],[-33.36853,-69.17826],[-33.36849,-69.17845],[-33.36842,-69.17863],[-33.36789,-69.17958],[-33.36768,-69.18016],[-33.36764,-69.18032],[-33.3675,-69.18083],[-33.36737,-69.18137],[-33.36723,-69.18196],[-33.36717,-69.18219],[-33.36714,-69.18229],[-33.36708,-69.18247],[-33.36686,-69.18296],[-33.36661,-69.18348],[-33.36657,-69.18357],[-33.36649,-69.18377],[-33.36663,-69.18384],[-33.36774,-69.18436],[-33.3683,-69.18469],[-33.36856,-69.18476],[-33.36914,-69.18485],[-33.36969,-69.18504],[-33.37047,-69.1853],[-33.37094,-69.18542],[-33.37126,-69.18544],[-33.37156,-69.18546],[-33.372,-69.18545],[-33.37233,-69.18543],[-33.37335,-69.18537],[-33.37434,-69.18534],[-33.37509,-69.18533],[-33.37526,-69.18534],[-33.37541,-69.18539],[-33.37684,-69.18605],[-33.37738,-69.18627],[-33.37769,-69.18636],[-33.37799,-69.18643],[-33.37867,-69.1865],[-33.37918,-69.18654],[-33.3793,-69.18655],[-33.37954,-69.18657],[-33.38135,-69.18658],[-33.3816,-69.18659],[-33.3818,-69.18662],[-33.38338,-69.18705],[-33.38354,-69.1871],[-33.38356,-69.18711],[-33.38362,-69.18714],[-33.38392,-69.18732],[-33.38422,-69.18755],[-33.38577,-69.18841],[-33.38654,-69.18886],[-33.38663,-69.18897],[-33.3867,-69.1891],[-33.38684,-69.18937],[-33.38744,-69.19081],[-33.38751,-69.19099],[-33.38817,-69.19347],[-33.38832,-69.19403],[-33.38817,-69.19347],[-33.3876,-69.19131],[-33.38751,-69.19099],[-33.38776,-69.19091],[-33.38816,-69.19078],[-33.38823,-69.19072],[-33.38828,-69.19062],[-33.3883,-69.19049],[-33.38817,-69.18772],[-33.388,-69.18494],[-33.38796,-69.18376],[-33.38785,-69.18211],[-33.38773,-69.18064],[-33.38767,-69.1796],[-33.38741,-69.17668],[-33.38731,-69.17551],[-33.38721,-69.17452],[-33.387,-69.17215],[-33.38694,-69.17145],[-33.3869,-69.17093],[-33.38688,-69.17078],[-33.38662,-69.16796],[-33.38638,-69.16562],[-33.38642,-69.16552],[-33.38647,-69.16548],[-33.38653,-69.16548],[-33.38657,-69.16549],[-33.38658,-69.16549],[-33.38664,-69.16549],[-33.38669,-69.16546],[-33.38674,-69.16541],[-33.38677,-69.16535],[-33.38678,-69.16528],[-33.38678,-69.16521],[-33.38676,-69.16515],[-33.38672,-69.1651],[-33.38668,-69.16507],[-33.38663,-69.16505],[-33.38657,-69.16505],[-33.38651,-69.16508],[-33.38639,-69.16509],[-33.3862,-69.1651],[-33.386,-69.1651],[-33.38577,-69.16507],[-33.38514,-69.16479],[-33.38453,-69.16452],[-33.38405,-69.16429],[-33.3837,-69.16414],[-33.38159,-69.16335],[-33.38128,-69.16321],[-33.38099,-69.16304],[-33.38092,-69.16298],[-33.38075,-69.16283],[-33.38053,-69.16258],[-33.38034,-69.16229],[-33.37946,-69.16056],[-33.37936,-69.16042],[-33.37921,-69.16024],[-33.37897,-69.15999],[-33.3789,-69.15993],[-33.37866,-69.15971],[-33.37853,-69.15953],[-33.37846,-69.15944],[-33.37829,-69.15915],[-33.37748,-69.15765],[-33.37711,-69.15693],[-33.37703,-69.15679],[-33.37652,-69.15583],[-33.376,-69.15484],[-33.37599,-69.15482],[-33.37552,-69.15391],[-33.37538,-69.15366],[-33.37525,-69.15349],[-33.37505,-69.15325],[-33.37496,-69.15314],[-33.37492,-69.15302],[-33.37493,-69.15291],[-33.37513,-69.15259],[-33.37522,-69.15245],[-33.37573,-69.15164],[-33.37586,-69.15144],[-33.37652,-69.15047],[-33.37703,-69.14977],[-33.37712,-69.14961],[-33.37715,-69.14956],[-33.37724,-69.14938],[-33.37734,-69.1491],[-33.37727,-69.14907],[-33.37711,-69.14898],[-33.37705,-69.14896],[-33.37549,-69.1482],[-33.3746,-69.14777],[-33.37448,-69.14771],[-33.37347,-69.14721],[-33.37297,-69.14697],[-33.37259,-69.14678],[-33.37247,-69.14672],[-33.37152,-69.14627],[-33.37114,-69.14609],[-33.37045,-69.14577],[-33.36942,-69.14527],[-33.36828,-69.1447],[-33.36714,-69.14414],[-33.36604,-69.14357],[-33.36497,-69.14302],[-33.36389,-69.14245],[-33.36364,-69.14233],[-33.36342,-69.14223],[-33.36375,-69.14307],[-33.36379,-69.14329],[-33.36379,-69.14336],[-33.36378,-69.14343],[-33.36377,-69.14353],[-33.36374,-69.14356],[-33.36372,-69.14358],[-33.3637,-69.14362],[-33.36369,-69.14366],[-33.36368,-69.1437],[-33.36368,-69.14372],[-33.36361,-69.14381],[-33.36357,-69.14386],[-33.3635,-69.14392],[-33.36273,-69.14446],[-33.3616,-69.14524],[-33.36167,-69.14529],[-33.36179,-69.14536],[-33.36209,-69.14552],[-33.36253,-69.14575],[-33.36257,-69.14576],[-33.36261,-69.14578],[-33.36303,-69.146],[-33.36346,-69.14622],[-33.36357,-69.14628],[-33.36376,-69.14638],[-33.36486,-69.14694],[-33.36593,-69.1475],[-33.36606,-69.14756],[-33.36605,-69.1477],[-33.36617,-69.14776]]}};

  function classifyVia(viaStr) {
    if (!viaStr) return 'por_vencedora';
    return /rim\s*11/i.test(viaStr) ? 'por_rim11' : 'por_vencedora';
  }

  function haversineMeters(lat1, lng1, lat2, lng2) {
    const R = 6371000;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(a));
  }

  function getBoardableStops(circuitId) {
    const circuit = CIRCUITS[circuitId] || CIRCUITS.por_vencedora;
    return circuit.stops.slice(0, -1);
  }

  function getStopById(stopId, circuitId) {
    const stops = getBoardableStops(circuitId);
    return stops.find((s) => s.id === stopId) || null;
  }

  function findNearestStop(lat, lng, circuitId) {
    const stops = getBoardableStops(circuitId);
    let bestStop = stops[0];
    let bestDist = Infinity;

    stops.forEach((s) => {
      const d = haversineMeters(lat, lng, s.lat, s.lng);
      if (d < bestDist) {
        bestDist = d;
        bestStop = s;
      }
    });

    const alternateStop = stops.find(
      (s) => s.id !== bestStop.id && haversineMeters(lat, lng, s.lat, s.lng) <= 75
    ) || null;

    let proximity = 'far';
    if (bestDist <= 120) proximity = 'at_stop';
    else if (bestDist <= 600) proximity = 'nearby';

    return {
      stop: bestStop,
      alternateStop,
      distanceMeters: Math.round(bestDist),
      walkingMinutes: Math.max(1, Math.round(bestDist / 75)),
      proximity
    };
  }

  function estimateOffsetAlongPolyline(lat, lng, circuitId) {
    const circuit = CIRCUITS[circuitId];
    if (!circuit || !circuit.polyline.length) return null;

    const poly = circuit.polyline;
    let totalLen = 0;
    const cumLens = [0];
    for (let i = 1; i < poly.length; i++) {
      totalLen += haversineMeters(poly[i - 1][0], poly[i - 1][1], poly[i][0], poly[i][1]);
      cumLens.push(totalLen);
    }

    let bestDist = Infinity;
    let bestIdx = 0;
    for (let i = 0; i < poly.length; i++) {
      const d = haversineMeters(lat, lng, poly[i][0], poly[i][1]);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }

    if (bestDist > 65 || totalLen === 0) return null;
    const ratio = cumLens[bestIdx] / totalLen;
    return Math.round(ratio * circuit.durationMin);
  }

  function findEquivalentStop(stop, targetCircuitId) {
    if (!stop) return null;
    const targetStops = getBoardableStops(targetCircuitId);

    const exact = targetStops.find((s) => s.id === stop.id);
    if (exact) return { stop: exact, offsetMin: exact.offsetMin };

    let best = null;
    let bestDist = Infinity;
    targetStops.forEach((s) => {
      const d = haversineMeters(stop.lat, stop.lng, s.lat, s.lng);
      if (d < bestDist) {
        bestDist = d;
        best = s;
      }
    });

    if (best && bestDist <= 90) {
      return { stop: best, offsetMin: best.offsetMin };
    }

    const projectedOffset = estimateOffsetAlongPolyline(stop.lat, stop.lng, targetCircuitId);
    if (projectedOffset !== null) {
      return { stop: { ...stop, offsetMin: projectedOffset }, offsetMin: projectedOffset };
    }

    return null;
  }

  const DELAY_FACTOR = 0.38;

  function getOffsetRange(offsetMin) {
    if (!offsetMin || offsetMin <= 0) return { minOffset: 0, maxOffset: 0 };
    const extra = Math.max(2, Math.round(offsetMin * DELAY_FACTOR));
    return { minOffset: offsetMin, maxOffset: offsetMin + extra };
  }

  function formatDuration(mins) {
    if (mins <= 1) return 'ahora';
    if (mins < 60) return `${mins} min`;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m === 0 ? `${h} hs` : `${h} hs ${m} min`;
  }

  function formatWaitRange(minWait, maxWait) {
    if (minWait === maxWait) {
      return minWait <= 1 ? 'Sale ahora' : `en ${formatDuration(minWait)}`;
    }
    if (minWait < 60) {
      return `en ${minWait} a ${maxWait} min`;
    }
    const mid = Math.round((minWait + maxWait) / 2);
    return `aprox. en ${formatDuration(mid)}`;
  }

  function getStopArrivals(selectedStop, referenceDate = new Date()) {
    if (!selectedStop || !window.BUS_DATA || typeof ScheduleEngine === 'undefined') return [];

    const currentMinutes = referenceDate.getHours() * 60 + referenceDate.getMinutes();
    const todayType = ScheduleEngine.getDayType(referenceDate);
    const tomorrowDate = new Date(referenceDate.getTime() + 24 * 60 * 60 * 1000);
    const tomorrowType = ScheduleEngine.getDayType(tomorrowDate);

    const matchingRoutes = BUS_DATA.routes.filter(
      (r) => r.origin === 'tupungato' && r.destination === 'rim11'
    );
    if (!matchingRoutes.length) return [];

    const arrivals = [];

    matchingRoutes.forEach((route) => {
      const companyInfo = BUS_DATA.companies[route.company] || { name: 'Colectivo' };
      const todayList = route.schedules[todayType] || [];
      const tomorrowList = route.schedules[tomorrowType] || [];

      const processItem = (item, forceTomorrow) => {
        const busCircuitId = classifyVia(item.via);
        const match = findEquivalentStop(selectedStop, busCircuitId);
        if (!match) return;

        const { minOffset, maxOffset } = getOffsetRange(match.offsetMin);
        const depMins = ScheduleEngine.timeToMinutes(item.time);
        const minArrivalMins = depMins + minOffset;
        const maxArrivalMins = depMins + maxOffset;

        let waitMin;
        let maxWaitMin;
        let inTransit = false;
        let inWindow = false;
        const isTomorrow = forceTomorrow;

        if (!forceTomorrow) {
          if (currentMinutes >= minArrivalMins && currentMinutes <= maxArrivalMins + 2) {
            inTransit = true;
            inWindow = true;
            waitMin = 0;
            maxWaitMin = Math.max(0, maxArrivalMins - currentMinutes);
          } else if (currentMinutes >= depMins && currentMinutes < minArrivalMins) {
            inTransit = true;
            waitMin = minArrivalMins - currentMinutes;
            maxWaitMin = maxArrivalMins - currentMinutes;
          } else if (minArrivalMins >= currentMinutes) {
            waitMin = minArrivalMins - currentMinutes;
            maxWaitMin = maxArrivalMins - currentMinutes;
          } else {
            return;
          }
        } else {
          waitMin = minArrivalMins + 1440 - currentMinutes;
          maxWaitMin = maxArrivalMins + 1440 - currentMinutes;
        }

        const minPassTime = ScheduleEngine.minutesToTime(minArrivalMins);
        const maxPassTime = ScheduleEngine.minutesToTime(maxArrivalMins);
        const passWindowLabel = minOffset === maxOffset
          ? `${minPassTime} hs`
          : `${minPassTime} – ${maxPassTime} hs`;

        arrivals.push({
          departureTime: item.time,
          minPassTime,
          maxPassTime,
          passWindowLabel,
          minOffsetMin: minOffset,
          maxOffsetMin: maxOffset,
          waitMin,
          maxWaitMin,
          waitLabel: inWindow ? 'Podría estar pasando' : formatWaitRange(waitMin, maxWaitMin),
          inTransit,
          inWindow,
          isTomorrow,
          via: item.via || CIRCUITS[busCircuitId].shortLabel,
          circuitId: busCircuitId,
          circuitLabel: CIRCUITS[busCircuitId].label,
          circuitColor: CIRCUITS[busCircuitId].color,
          company: companyInfo.name,
          price: route.estimatedPrice || '$1.500'
        });
      };

      todayList.forEach((item) => processItem(item, false));
      tomorrowList.slice(0, 3).forEach((item) => processItem(item, true));
    });

    arrivals.sort((a, b) => a.waitMin - b.waitMin);
    return arrivals;
  }

  function slicePolyline(polyline, startRatio, endRatio) {
    if (polyline.length < 2) return polyline;
    const sRatio = Math.max(0, Math.min(1, startRatio));
    const eRatio = Math.max(sRatio, Math.min(1, endRatio));

    let totalLen = 0;
    const cumLens = [0];
    for (let i = 1; i < polyline.length; i++) {
      totalLen += haversineMeters(polyline[i - 1][0], polyline[i - 1][1], polyline[i][0], polyline[i][1]);
      cumLens.push(totalLen);
    }
    if (totalLen === 0) return polyline;

    const startDist = totalLen * sRatio;
    const endDist = totalLen * eRatio;
    const result = [interpolatePointOnPolyline(polyline, sRatio)];

    for (let i = 1; i < polyline.length - 1; i++) {
      if (cumLens[i] > startDist && cumLens[i] < endDist) {
        result.push(polyline[i]);
      }
    }
    result.push(interpolatePointOnPolyline(polyline, eRatio));
    return result;
  }

  function interpolatePointOnPolyline(polyline, ratio) {
    if (!polyline.length) return null;
    const clamped = Math.max(0, Math.min(1, ratio));
    let totalLen = 0;
    const segLens = [];

    for (let i = 1; i < polyline.length; i++) {
      const d = haversineMeters(polyline[i - 1][0], polyline[i - 1][1], polyline[i][0], polyline[i][1]);
      segLens.push(d);
      totalLen += d;
    }

    const target = totalLen * clamped;
    let acc = 0;
    for (let i = 0; i < segLens.length; i++) {
      if (acc + segLens[i] >= target && segLens[i] > 0) {
        const t = (target - acc) / segLens[i];
        const lat = polyline[i][0] + (polyline[i + 1][0] - polyline[i][0]) * t;
        const lng = polyline[i][1] + (polyline[i + 1][1] - polyline[i][1]) * t;
        return [lat, lng];
      }
      acc += segLens[i];
    }
    return polyline[polyline.length - 1];
  }

  function getEstimatedActiveBuses(referenceDate = new Date()) {
    if (!window.BUS_DATA || typeof ScheduleEngine === 'undefined') return [];
    const currentMinutes = referenceDate.getHours() * 60 + referenceDate.getMinutes();
    const todayType = ScheduleEngine.getDayType(referenceDate);
    const matchingRoutes = BUS_DATA.routes.filter(
      (r) => r.origin === 'tupungato' && r.destination === 'rim11'
    );

    const active = [];
    matchingRoutes.forEach((route) => {
      const list = route.schedules[todayType] || [];
      list.forEach((item) => {
        const circuitId = classifyVia(item.via);
        const circuit = CIRCUITS[circuitId];
        const depMins = ScheduleEngine.timeToMinutes(item.time);
        const elapsed = currentMinutes - depMins;
        const slowDuration = Math.round(circuit.durationMin * (1 + DELAY_FACTOR));

        if (elapsed >= 0 && elapsed <= slowDuration) {
          const slowRatio = Math.min(1, elapsed / slowDuration);
          const fastRatio = Math.min(1, elapsed / circuit.durationMin);
          const midRatio = (slowRatio + fastRatio) / 2;
          const pos = interpolatePointOnPolyline(circuit.polyline, midRatio);
          const corridor = slicePolyline(circuit.polyline, slowRatio, fastRatio);

          const slowStop = circuit.stops.find((s) => getOffsetRange(s.offsetMin).maxOffset >= elapsed)
            || circuit.stops[circuit.stops.length - 1];
          const fastStop = circuit.stops.find((s) => s.offsetMin >= elapsed)
            || circuit.stops[circuit.stops.length - 1];

          if (pos) {
            active.push({
              lat: pos[0],
              lng: pos[1],
              corridor,
              circuitId,
              circuitLabel: circuit.label,
              color: circuit.color,
              departureTime: item.time,
              elapsedMin: elapsed,
              slowStop,
              fastStop
            });
          }
        }
      });
    });

    return active;
  }

  function getDirectionArrows(circuitId, count = 8) {
    const circuit = CIRCUITS[circuitId];
    if (!circuit || circuit.polyline.length < 2) return [];
    const poly = circuit.polyline;

    let totalLen = 0;
    const segLens = [];
    for (let i = 1; i < poly.length; i++) {
      const d = haversineMeters(poly[i - 1][0], poly[i - 1][1], poly[i][0], poly[i][1]);
      segLens.push(d);
      totalLen += d;
    }

    const arrows = [];
    for (let k = 1; k <= count; k++) {
      const target = (totalLen * k) / (count + 1);
      let acc = 0;
      for (let i = 0; i < segLens.length; i++) {
        if (acc + segLens[i] >= target && segLens[i] > 0) {
          const t = (target - acc) / segLens[i];
          const lat = poly[i][0] + (poly[i + 1][0] - poly[i][0]) * t;
          const lng = poly[i][1] + (poly[i + 1][1] - poly[i][1]) * t;
          const dLat = poly[i + 1][0] - poly[i][0];
          const dLng = (poly[i + 1][1] - poly[i][1]) * Math.cos((lat * Math.PI) / 180);
          const bearingDeg = (Math.atan2(dLng, dLat) * 180) / Math.PI;
          arrows.push({ lat, lng, bearingDeg });
          break;
        }
        acc += segLens[i];
      }
    }
    return arrows;
  }

  return {
    CIRCUITS,
    classifyVia,
    haversineMeters,
    getOffsetRange,
    getBoardableStops,
    getStopById,
    findNearestStop,
    findEquivalentStop,
    getStopArrivals,
    getEstimatedActiveBuses,
    getDirectionArrows
  };
})();

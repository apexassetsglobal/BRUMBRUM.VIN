export const bicycleGroups = [
  {title:['Rowery górskie i sportowe','Mountain and sport bikes'], kinds:{
    mtb:['MTB','Mountain bike'],xc:['MTB XC / Cross Country','MTB XC / Cross Country'],trail:['MTB Trail','MTB Trail'],enduro:['MTB Enduro','MTB Enduro'],downhill:['MTB Downhill','MTB Downhill'],hardtail:['MTB Hardtail','MTB Hardtail'],full:['MTB Full Suspension','MTB Full Suspension'],gravel:['Gravel','Gravel'],road:['Szosowe','Road'],aero:['Szosowe Aero','Aero road'],endurance:['Szosowe Endurance','Endurance road'],triathlon:['Triathlonowe / czasowe','Triathlon / time trial'],bmx:['BMX','BMX'],dirt:['Dirt Jump','Dirt jump'],trial:['Trial','Trials']}},
  {title:['Rowery miejskie i turystyczne','City and touring bikes'], kinds:{
    city:['Miejskie','City'],trekking:['Trekkingowe','Trekking'],cross:['Crossowe','Hybrid'],touring:['Turystyczne / wyprawowe','Touring'],folding:['Składane','Folding'],cargo:['Cargo / transportowe','Cargo'],fat:['Fatbike','Fat bike']}},
  {title:['Rowery dziecięce i specjalne','Kids’ and specialist bikes'], kinds:{
    balance:['Biegowe','Balance'],kids:['Dziecięce','Children’s'],youth:['Młodzieżowe','Youth'],tandem:['Tandemy','Tandems'],recumbent:['Poziome','Recumbent'],tricycle:['Trójkołowe','Tricycles'],other:['Pozostałe rowery','Other bikes']}}
];
export const bikeKinds=Object.assign({},...bicycleGroups.map(group=>group.kinds));
export const electricKinds={mtb:'E-MTB',gravel:'E-Gravel',road:'E-Road',trekking:'E-Trekking',city:'E-City',cargo:'E-Cargo',folding:'E-Folding',other:'Inne e-bike'};
export const bikeFields={
  frameSize:['Rozmiar ramy','Frame size'],wheelSize:['Koła (cale)','Wheels (inches)'],frameMaterial:['Materiał ramy','Frame material'],bikeBrakes:['Hamulce','Brakes'],suspension:['Amortyzacja','Suspension'],bikeDrive:['Typ napędu','Drivetrain'],gears:['Liczba przełożeń','Gears'],riderHeight:['Wzrost rowerzysty (cm)','Rider height (cm)'],warranty:['Gwarancja','Warranty'],bikeExtras:['Wyposażenie roweru','Bike equipment']
};
export const electricFields={
  motorBrand:['Producent silnika','Motor manufacturer'],motorWatts:['Moc znamionowa (W)','Rated power (W)'],batteryWh:['Pojemność baterii (Wh)','Battery capacity (Wh)'],bikeRange:['Deklarowany zasięg (km)','Claimed range (km)'],bikeMileage:['Przebieg (km)','Mileage (km)'],batteryHealth:['Stan baterii','Battery condition'],motorPosition:['Umiejscowienie silnika','Motor position']
};
export const bikeModels={
  Trek:['Marlin','Fuel EX','Domane','Émonda'],Specialized:['Rockhopper','Stumpjumper','Tarmac','Roubaix'],Giant:['Talon','Trance','Defy','TCR'],Cube:['Aim','Attention','Stereo','Reaction','Stereo Hybrid 140','Reaction Hybrid'],
  Cannondale:['Topstone'],Scott:['Spark'],Merida:['Scultura'],Kross:['Level'],Romet:['Aspre'],Orbea:['Orca'],Canyon:['Grail'],Bianchi:['Oltre'],Focus:['Izalco Max'],KTM:['Scarp'],Haibike:['AllMtn'],Bulls:['Copperhead'],Lapierre:['Zesty'],Kellys:['Gate'],Marin:['Four Corners'],'Santa Cruz':['Hightower'],'YT Industries':['Jeffsy'],Mondraker:['Foxy'],Polygon:['Siskiu'],Rockrider:['ST 100'],"B'Twin":['Triban 500']
};

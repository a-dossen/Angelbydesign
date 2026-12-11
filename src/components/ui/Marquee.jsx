function makeAsciiPattern(source) {
  const rows = source.split('\n')
  const firstColumn = Math.min(
    ...rows.filter((row) => /\S/.test(row)).map((row) => row.search(/\S/)),
  )

  return rows
    .map((row) => row.slice(firstColumn).replace(/ +$/, '').replaceAll(',', '.'))
    .join('\n')
}

const patterns = {
  lace: makeAsciiPattern(`.-~*~-. .-~*~-. .-~*~-. .-~*~-.
.-*'  *  '-..-*'  *  '-..-*'  *  '-.
  '*-._.-*'    '*-._.-*'    '*-._.-*'
`),
  wings: makeAsciiPattern(`                                                                                                              
                                                                                                              
                                                                                                              
                                                                                                              
                                                                                                              
                                                                                                              
                                                                                                              
                                                                                                              
                    ,                                                                   ,                     
         ,        ,,,, ,                                                               ,,,,,       ,,,        
                       ,                                                                   ,                  
       ,,             ,                                                                ,   ,                  
       ,,               ,  ,                                          ,          ,,   ,               ,       
     ,            ,    ,,    ,,                                       ,         ,,   ,,    ,           ,      
      ,   ,      ,,,,   ,,  ,,  ,,,,                                       ,,,   ,      ,,,,        ,  ,      
          ,       ,,  ,  ,,     ,,,.,,  ,                             ,,,,,,,,   ,,,, ,   ,,           ,  ,   
    ,     ,        ,   ,,.,,,,  ,,,.,,,,,                            ,.,, ,,.,  ,,,,,,,   ,,       ,      ,   
    ,     ,,       ,,  ,  ,,, ,,  ,,                                  ,,  ,,,,   ,,   ,   ,        ,    ,     
          ,         ,,  ,   , ,,,                                     ,          ,   ,, ,,,      , ,   ,      
      ,      ,       ,  ,,,  ,,,                                      ,     , ,, ,  ,,  ,       ,,        ,   
      ,,               ,,,,,,                                           ,, ,     ,,,,,,,              ,,      
      ,,,       ,      ,., , ,,                                                ,,,,,,,,      ,   ,    ,,      
       ,,,  ,    ,,     ,,,  ,,,                                             ,  ,, ,,,,    ,,    .   ,.       
         ,         ,,    ,, , ,                                          ,  ,,,  ,, ,,    ,,    ,   ,,,       
        ,,  ,  ,,  ,,,     ,,,,,                                           ,,   ,,,    ,,,,   ,     ,,        
         ,             ,     ,,                                                ,,     ,             ,,        
          ,   ,        ,,,,                                                  ,      ,,,                       
                     ,  ,,,, ,                                                   ,,, ,          ,,            
                 ,,  ,,,      ,,,                                          , ,, ,          ,,  ,              
                 ,,,   ,,       , ,,                                       ,,         ,   ,,,                 
                    ,,, ,,                                                ,      ,  ,,     ,                  
                       , ,,     ,,                                          ,,     ,  ,,                      
                         ,, ,,    ,,                                      ,.,    ,,,                          
                            ,,,,  ,,,,                                 ,,  , ,,,,,                            
                             ,   ,,,   ,,,                          ,,,,   ,,,  ,,                            
                                                                          ,                                   
                                            ,                   ,,,                                           
                                                                ,,
`),
}

export default function Marquee({ variant }) {
  const pattern = patterns[variant]
  const row = Array.from({ length: 8 }, (_, index) => index)
  return (
    <div className={`marquee marquee--${variant}`} aria-hidden="true">
      <div className="marquee__track">
        {row.map((index) => <pre key={index}>{pattern}</pre>)}
      </div>
    </div>
  )
}

# Citações de horário em livros em domínio público.
# (hora, texto exibido, trecho que mostra a hora, original para conferir no arquivo, livro-chave, tradução?)
# Livros em português: texto na grafia da edição do Project Gutenberg.
# Livros em inglês: tradução nossa; o original fica no campo "orig".

OBRAS = {
 "bras": ("Machado de Assis", "Memórias póstumas de Brás Cubas", 1881, "Memorias-Posthumas-de-Braz-Cubas_54829"),
 "quincas": ("Machado de Assis", "Quincas Borba", 1891, "Quincas-Borba_55682"),
 "casmurro": ("Machado de Assis", "Dom Casmurro", 1899, "Dom-Casmurro_55752"),
 "esau": ("Machado de Assis", "Esaú e Jacó", 1904, "Esau-e-Jacob_56737"),
 "aires": ("Machado de Assis", "Memorial de Aires", 1908, "Memorial-de-Ayres_55797"),
 "semdata": ("Machado de Assis", "Histórias sem data", 1884, "Historias-sem-data_33056"),
 "serras": ("Eça de Queirós", "A cidade e as serras", 1901, "A-Cidade-e-as-Serras_18220"),
 "dracula": ("Bram Stoker", "Drácula", 1897, "Dracula_345"),
 "dorian": ("Oscar Wilde", "O retrato de Dorian Gray", 1891, "The-Picture-of-Dorian-Gray_174"),
 "carmilla": ("J. Sheridan Le Fanu", "Carmilla", 1872, "Carmilla_10007"),
 "frank": ("Mary Shelley", "Frankenstein", 1818, "Frankenstein_84"),
 "jekyll": ("Robert Louis Stevenson", "O médico e o monstro", 1886, "The-Strange-Case-of-Dr.-Jekyll-and-Mr.-Hyde_43"),
 "carol": ("Charles Dickens", "Um conto de Natal", 1843, "A-Christmas-Carol_46"),
 "alice": ("Lewis Carroll", "Alice no País das Maravilhas", 1865, "Alice-s-Adventures-in-Wonderland_11"),
 "signo": ("Arthur Conan Doyle", "O signo dos quatro", 1890, "The-Sign-of-the-Four_2097"),
 "baskerville": ("Arthur Conan Doyle", "O cão dos Baskerville", 1902, "The-Hound-of-the-Baskervilles_2852"),
 "crime": ("Fiódor Dostoiévski", "Crime e castigo", 1866, "Crime-and-Punishment_2554"),
 "fantasma": ("Gaston Leroux", "O fantasma da ópera", 1910, "The-Phantom-of-the-Opera_175"),
 "meianoite": ("Machado de Assis", "Histórias da meia-noite", 1873, "pt.wikisource: As bodas de Luís Duarte (fac-símile Garnier, 1873)"),
 "cortico": ("Aluísio Azevedo", "O cortiço", 1890, "O-Cortico_69187"),
 "policarpo": ("Lima Barreto", "Triste fim de Policarpo Quaresma", 1915, "Triste-Fim-de-Polycarpo-Quaresma_67535"),
 "sintra": ("Eça de Queirós e Ramalho Ortigão", "O mistério da estrada de Sintra", 1870, "O-Mysterio-da-Estrada-de-Cintra_20574"),
 "bernardo": ("Graciliano Ramos", "S. Bernardo", 1934, "pt.wikisource: S. Bernardo (Ariel, 1934), p. 178"),
 "volta": ("Jules Verne", "A volta ao mundo em 80 dias", 1872, "Le-tour-du-monde-en-quatre-vingts-jours_800 (francês)"),
 "lua": ("Jules Verne", "Ao redor da Lua", 1870, "Autour-de-la-Lune_4717 (francês)"),
 "pedra": ("Wilkie Collins", "A pedra da lua", 1868, "The-Moonstone_155"),
 "metamorfose": ("Franz Kafka", "A metamorfose", 1915, "Die-Verwandlung_22367 (alemão)"),
 "aventuras": ("Arthur Conan Doyle", "As aventuras de Sherlock Holmes", 1892, "The-Adventures-of-Sherlock-Holmes_1661"),
 "drood": ("Charles Dickens", "O mistério de Edwin Drood", 1870, "The-Mystery-of-Edwin-Drood_564"),
 "esperancas": ("Charles Dickens", "Grandes esperanças", 1861, "Great-Expectations_1400"),
 "dalloway": ("Virginia Woolf", "Mrs Dalloway", 1925, "Mrs.-Dalloway_71865"),
 "ulisses": ("James Joyce", "Ulisses", 1922, "Ulysses_4300"),
 "sonho": ("William Shakespeare", "Sonho de uma noite de verão", 1600, "A-Midsummer-Night-s-Dream_1514"),
 "jude": ("Thomas Hardy", "Jude, o obscuro", 1895, "Jude-the-Obscure_153"),
 "jogador": ("Fiódor Dostoiévski", "O jogador", 1866, "The-Gambler_2197 (trad. Garnett)"),
 "subsolo": ("Fiódor Dostoiévski", "Memórias do subsolo", 1864, "Notes-from-the-Underground_600 (trad. Garnett)"),
 "luva": ("Machado de Assis", "A mão e a luva", 1874, "A-Mao-e-A-Luva_53101"),
 "austen": ("Jane Austen", "Amor e amizade e outros escritos de juventude", 1790, "Love-and-Freindship_1212"),
 "quixote": ("Miguel de Cervantes", "Dom Quixote", 1605, "Don-Quijote_2000 (espanhol)"),
 "basilio": ("Eça de Queirós", "O primo Basílio", 1878, "O-Primo-Bazilio_42942"),
 "perdicao": ("Camilo Castelo Branco", "Amor de perdição", 1862, "Amor-de-Perdicao_16425"),
 "mulher_branco": ("Wilkie Collins", "A mulher de branco", 1860, "The-Woman-in-White_583"),
 "maias": ("Eça de Queirós", "Os Maias", 1888, "Os-Maias_40409"),
 "amaro": ("Eça de Queirós", "O crime do padre Amaro", 1875, "O-crime-do-padre-Amaro_31971"),
 "ateneu": ("Raul Pompeia", "O Ateneu", 1888, "O-Atheneu_68541"),
 "reliquias": ("Machado de Assis", "Relíquias de casa velha", 1906, "Reliquias-de-Casa-Velha_67935"),
 "morro": ("Emily Brontë", "O morro dos ventos uivantes", 1847, "Wuthering-Heights_768"),
 "idiota": ("Fiódor Dostoiévski", "O idiota", 1869, "The-Idiot_2638 (trad. Martin)"),
 "memorias_holmes": ("Arthur Conan Doyle", "Memórias de Sherlock Holmes", 1893, "The-Memoirs-of-Sherlock-Holmes_834"),
 "volta_holmes": ("Arthur Conan Doyle", "A volta de Sherlock Holmes", 1905, "The-Return-of-Sherlock-Holmes_108"),
 "tess": ("Thomas Hardy", "Tess dos d'Urbervilles", 1891, "Tess-of-the-d-Urbervilles_110"),
 "bleak": ("Charles Dickens", "A casa soturna", 1853, "Bleak-House_1023"),
 "karamazov": ("Fiódor Dostoiévski", "Os irmãos Karamázov", 1880, "The-Brothers-Karamazov_28054 (trad. Garnett)"),
 "eyre": ("Charlotte Brontë", "Jane Eyre", 1847, "Jane-Eyre_1260"),
 "estrangeiro": ("Albert Camus", "O estrangeiro", 1942, "obra protegida: só resumo"),
 "nausea": ("Jean-Paul Sartre", "A náusea", 1938, "obra protegida: só resumo"),
 "admiravel": ("Aldous Huxley", "Admirável mundo novo", 1932, "obra protegida: só resumo"),
 "maus": ("Art Spiegelman", "Maus", 1991, "obra protegida: só resumo"),
 "lahiri": ("Jhumpa Lahiri", "Intérprete de males", 1999, "obra protegida: só resumo"),
 "rum": ("Hunter S. Thompson", "Diário de um jornalista bêbado", 1998, "obra protegida: só resumo"),
 "pereira": ("Antonio Tabucchi", "Afirma Pereira", 1994, "obra protegida: só resumo"),
 "annefrank": ("Anne Frank", "O diário de Anne Frank", 1947, "obra protegida: só resumo"),
 "nemesis": ("Philip Roth", "Nêmesis", 2010, "obra protegida: só resumo"),
 "moyes": ("Jojo Moyes", "Como eu era antes de você", 2012, "obra protegida: só resumo"),
}

C = [
 # 00h
 ("00:00","dracula","Não sabe que esta noite, quando o relógio bater meia-noite, todas as coisas más do mundo terão pleno domínio?","quando o relógio bater meia-noite","Do you not know that to-night, when the clock strikes midnight, all the evil things in the world will have full sway?"),
 ("00:00","dorian","Enquanto a meia-noite batia golpes de bronze no ar escuro, Dorian Gray, vestido com simplicidade e com um cachecol em volta do pescoço, saiu de casa em silêncio.","a meia-noite batia golpes de bronze","As midnight was striking bronze blows upon the dusky air, Dorian Gray, dressed commonly, and with a muffler wrapped round his throat, crept quietly out of his house."),
 ("00:00","frank","Um ser que eu mesmo tinha formado e dotado de vida me encontrara à meia-noite entre os precipícios de uma montanha inacessível.","à meia-noite","A being whom I myself had formed, and endued with life, had met me at midnight among the precipices of an inaccessible mountain."),
 ("00:00","aires","Antes de me despir quero escrever o que ouvi agora ha pouco (meia noite) á picante Cesaria.","meia noite",None),
 ("00:10","dracula","Um pouco depois da meia-noite veio do mar um som estranho, e lá no alto o ar começou a trazer um ribombo estranho, fraco e oco.","Um pouco depois da meia-noite","A little after midnight came a strange sound from over the sea, and high overhead the air began to carry a strange, faint, hollow booming."),
 ("00:20","jekyll","Ele andava depressa, caçado pelos próprios medos, falando sozinho, contando os minutos que ainda o separavam da meia-noite.","os minutos que ainda o separavam da meia-noite","He walked fast, hunted by his fears, chattering to himself, skulking through the less frequented thoroughfares, counting the minutes that still divided him from midnight."),
 # 01h
 ("01:00","aires","Cheguei cedo a caza, onze horas, e só perto de uma comecei a conciliar o somno.","perto de uma","Cheguei cedo a caza, onze horas, e só perto de uma comecei a conciliar o somno"),
 ("01:30","casmurro","Amanheceu, quando cuidava não ser mais que uma ou duas horas.","uma ou duas horas",None),
 # 02h
 ("02:00","fantasma","E, às duas horas da manhã, ele entrou no corredor, atrás dos bastidores, que levava ao camarim de Christine Daaé.","às duas horas da manhã","and, at two o'clock in the morning, he turned down the passage, behind the scenes, that led to Christine Daae's dressing-room."),
 ("02:30","dorian","Cheguei às duas e meia, se você quer saber a hora exata.","às duas e meia","I came in at half-past two, if you wish to know the exact time."),
 # 03h
 ("03:00","dorian","Bateram as três horas, e as quatro, e a meia hora soou o seu duplo carrilhão, mas Dorian Gray não se mexeu.","Bateram as três horas","Three o'clock struck, and four, and the half-hour rang its double chime, but Dorian Gray did not stir."),
 # 04h
 ("04:00","carmilla","Já passava das quatro horas, e preferi passar as horas de escuridão que restavam no quarto de Madame.","passava das quatro horas","It was past four o'clock, and I preferred passing the remaining hours of darkness in Madame's room."),
 ("04:30","dorian","Bateram as três horas, e as quatro, e a meia hora soou o seu duplo carrilhão, mas Dorian Gray não se mexeu.","a meia hora soou o seu duplo carrilhão","Three o'clock struck, and four, and the half-hour rang its double chime, but Dorian Gray did not stir."),
 # 05h
 ("05:00","serras","Quando abri a janella, ás cinco horas, quasi gritei de puro gosto!","ás cinco horas",None),
 ("05:30","esau","—O senhor tinha pressa, e eu accordei ás cinco e meia para servil-o.","ás cinco e meia",None),
 ("05:40","esau","ás cinco horas e quarenta minutos estava de pé.","ás cinco horas e quarenta minutos",None),
 ("05:43","semdata","—Como ia dizendo a Vossa Reverendissima, morri no dia vinte de março de 1860, ás cinco horas e quarenta e tres minutos da manhã.","ás cinco horas e quarenta e tres minutos da manhã",None),
 # 06h
 ("06:00","serras","Logo de manhã, ás seis horas, eu, no meu quarto, mexendo ainda regaladamente o meu corpo nos colchões de fresco folhelho, sentia os seus rijos sapatões pelo corredor.","ás seis horas","Logo de manhã, ás seis horas, eu, no meu quarto, mexendo ainda regaladamente o meu corpo nos colchões de fresco folhelho, sentia os seus rijos sapatões pelo corredor"),
 ("06:00","dracula","Às seis horas Van Helsing veio me render.","Às seis horas","At six o'clock Van Helsing came to relieve me."),
 # 07h
 ("07:00","semdata","Jeremias recebeu os tres credores, entre sete e oito horas da manha.","entre sete e oito horas da manha",None),
 ("07:30","esau","Chegou ás sete horas e meia, entrou, subiu ao terraço e olhou para o mar.","ás sete horas e meia",None),
 # 08h
 ("08:00","quincas","Rubião fitava a enseada, — eram oito horas da manhã.","eram oito horas da manhã",None),
 ("08:00","serras","Desde as oito horas a campainha do telephone repicava por elle, com impaciencia, quasi com colera, como por um escravo tardio.","Desde as oito horas",None),
 ("08:00","fantasma","Ao passo que na Ópera, às oito horas da manhã, não há ninguém, entende?","às oito horas da manhã","Whereas, at the Opera, at eight o'clock in the morning, there is no one about, do you see!"),
 ("08:30","signo","Já era entre oito e nove horas, e eu sentia uma forte reação depois das emoções seguidas da noite.","entre oito e nove horas","It was between eight and nine o'clock now, and I was conscious of a strong reaction after the successive excitements of the night."),
 # 09h
 ("09:00","serras","No 202, todas as manhãs, ás nove horas, depois do meu chocolate e ainda em chinelas, penetrava no quarto de Jacintho.","ás nove horas",None),
 ("09:00","dorian","Às nove horas da manhã seguinte, o criado entrou com uma xícara de chocolate numa bandeja e abriu as venezianas.","Às nove horas da manhã seguinte","At nine o'clock the next morning his servant came in with a cup of chocolate on a tray and opened the shutters."),
 ("09:30","crime","Era uma intimação comum da delegacia do distrito para comparecer naquele mesmo dia, às nove e meia, ao escritório do comissário.","às nove e meia","It was an ordinary summons from the district police-station to appear that day at half-past nine at the office of the district superintendent."),
 # 10h
 ("10:00","serras","Depois do banho e do chocolate, ás dez horas, consolado e quentinho dentro do roupão de velludo, rompi pelo quarto do meu Principe, de braços abertos e sedentos.","ás dez horas","Depois do banho e do chocolate, ás dez horas, consolado e quentinho dentro do roupão de velludo, rompi pelo quarto do meu Principe, de braços abertos e sedentos"),
 ("10:00","esau","A mãe veiu acordal-a, ás dez horas da manhã, chamando-lhe dorminhoca.","ás dez horas da manhã","A mãe veiu acordal-a, ás dez horas da manhã, chamando-lhe dorminhoca"),
 ("10:00","dracula","Amaldiçoei a preguiça dos criados, que ficavam na cama a uma hora daquelas (já eram dez horas), e toquei e bati de novo, com mais impaciência.","já eram dez horas","I cursed the laziness of the servants that they should lie abed at such an hour--for it was now ten o'clock--and so rang and knocked again, but more impatiently"),
 # 11h
 ("11:00","casmurro","eu é que não escapei ao effeito da insinuação, e no domingo, ás onze horas, corri á rua dos Invalidos.","ás onze horas",None),
 ("11:00","fantasma","Firmin Richard chegou ao escritório naquela manhã às onze horas.","às onze horas","Firmin Richard reached his office that morning at eleven o'clock."),
 ("11:05","semdata","Quero morrer ao meio-dia, e passa de onze horas.","passa de onze horas",None),
 ("11:30","aires","Tristão cumpriu a promessa, veiu almoçar commigo, eram onze horas e meia.","eram onze horas e meia",None),
 ("11:30","dracula","Jonathan estará aqui às onze e meia, e você precisa vir almoçar conosco para vê-lo.","às onze e meia","Jonathan will be here at half-past eleven, and you must come to lunch with us and see him then"),
 # 12h
 ("12:00","aires","O cazamento foi ao meio-dia em ponto na matriz da Gloria, poucas pessoas, muita comoção.","ao meio-dia em ponto",None),
 ("12:00","serras","Ao meio dia, um tam-tam argentino e melancholico ressoava, chamando ao almoço.","Ao meio dia",None),
 ("12:00","bras","Ao meio dia, veiu o creado dizer-me que estava na sala uma senhora, coberta com um véo.","Ao meio dia",None),
 ("12:00","semdata","E continuavam a ler, saltando pedaços e paginas, até que bateu meio-dia.","bateu meio-dia",None),
 ("12:00","dracula","Por sorte os homens vieram correndo e chegaram bem a tempo, porque, à badalada do meio-dia, ele ficou tão violento que foi preciso toda a força deles para segurá-lo.","à badalada do meio-dia","Fortunately the men came at a run, and were just in time, for at the stroke of noon he became so violent that it took all their strength to hold him."),
 ("12:00","carol","Não é possível que tenha acontecido alguma coisa ao sol, e isto é meio-dia!","isto é meio-dia","It isn't possible that anything has happened to the sun, and this is twelve at noon!"),
 ("12:30","dorian","Já passava muito do meio-dia quando ele acordou.","passava muito do meio-dia","It was long past noon when he awoke."),
 # 13h
 ("13:00","aires","Á uma hora da tarde estavamos de volta ao Flamengo, e pouco depois almoçavamos.","Á uma hora da tarde",None),
 ("13:00","carmilla","Ela costumava descer muito tarde, em geral não antes de uma hora; então tomava uma xícara de chocolate, mas não comia nada.","não antes de uma hora","She used to come down very late, generally not till one o'clock, she would then take a cup of chocolate, but eat nothing"),
 ("13:30","alice","Uma e meia, hora do almoço!","Uma e meia","Half-past one, time for dinner!"),
 # 14h
 ("14:00","bras","Dito isto, expirei ás duas horas da tarde de uma sexta feira do mez de agosto de 1869, na minha bella chacara de Catumby.","ás duas horas da tarde",None),
 ("14:00","esau","Só ás duas horas da tarde, quando Santos lhe entrou em casa, acreditou na queda do imperio.","ás duas horas da tarde",None),
 ("14:00","fantasma","Ele teve a bondade de me dizer que eram duas horas da tarde.","duas horas da tarde","he was good enough to tell me that it was two o'clock in the afternoon."),
 ("14:30","semdata","outro andava derretido por Sicrana, e ella por elle, tanto que eram certos na rua do Ouvidor ás quartas e sabbados, entre duas e tres horas.","entre duas e tres horas",None),
 ("14:30","dracula","Eram duas e meia quando bateram à porta.","duas e meia","It was half-past two o'clock when the knock came."),
 # 15h
 ("15:00","semdata","Batiam tres horas da tarde.","tres horas da tarde",None),
 ("15:00","signo","Às três horas da tarde a campainha tocou alto, ouviu-se uma voz autoritária no vestíbulo.","Às três horas da tarde","At three o'clock in the afternoon there was a loud peal at the bell, an authoritative voice in the hall"),
 ("15:30","signo","São só três e meia.","três e meia","It is only half-past three."),
 # 16h
 ("16:00","semdata","Ao bater das quatro horas (era a hora do marido) nada de marido.","Ao bater das quatro horas",None),
 ("16:00","bras","Tres semanas depois, indo á casa de Virgilia, — eram quatro horas da tarde, — achei-a triste e abatida.","eram quatro horas da tarde",None),
 ("16:30","semdata","Nem ás quatro, nem ás quatro e meia.","ás quatro e meia",None),
 # 17h
 ("17:00","dorian","Estou quase sempre em casa às cinco horas.","às cinco horas","I am nearly always at home at five o'clock."),
 ("17:00","aires","Assim os encontrei ha dias na rua de Ipiranga, eram cinco horas da tarde.","eram cinco horas da tarde",None),
 ("17:30","semdata","Eram cinco horas e meia, quando o Galvão chegou.","Eram cinco horas e meia",None),
 ("17:30","dracula","Hoje ele voltou e entrou na sala quase aos pulos, por volta das cinco e meia, e me enfiou na mão a Westminster Gazette da noite anterior.","por volta das cinco e meia","To-day he came back, and almost bounded into the room at about half-past five o'clock, and thrust last night's \"Westminster Gazette\" into my hand."),
 ("17:45","dorian","Se você tivesse entrado ontem num certo momento, lá pelas cinco e meia, ou quinze para as seis, teria me encontrado em lágrimas.","quinze para as seis","If you had come in yesterday at a particular moment--about half-past five, perhaps, or a quarter to six--you would have found me in tears."),
 # 18h
 ("18:00","casmurro","morre-se muito bem ás seis ou sete horas da tarde.","ás seis ou sete horas da tarde",None),
 ("18:00","dracula","Quando ele chegou eram quase seis horas, e o sol se punha cheio e quente, e a luz vermelha entrava pela janela e dava mais cor às faces pálidas.","quase seis horas","When he arrived it was nearly six o'clock, and the sun was setting full and warm, and the red light streamed in through the window and gave more colour to the pale cheeks."),
 ("18:00","quincas","Davam seis horas, todos á mesa.","Davam seis horas",None),
 ("18:00","dorian","Quando Lord Henry entrou, às seis horas, encontrou-o chorando como alguém cujo coração vai se partir.","às seis horas","When Lord Henry came in at six o'clock, he found him crying as one whose heart will break."),
 # 19h
 ("18:55","signo","Era uma noite de setembro, ainda não eram sete horas, mas o dia tinha sido triste, e uma névoa densa e garoenta pairava baixa sobre a grande cidade.","ainda não eram sete horas","It was a September evening, and not yet seven o'clock, but the day had been a dreary one, and a dense drizzly fog lay low upon the great city."),
 ("19:00","dorian","Bem, uma noite, por volta das sete horas, resolvi sair em busca de alguma aventura.","por volta das sete horas","Well, one evening about seven o'clock, I determined to go out in search of some adventure."),
 ("19:30","quincas","Eram sete horas e meia da noite, ou mais, perto de oito.","sete horas e meia da noite",None),
 # 20h
 ("20:00","semdata","De noite seriam oito horas, o Andrade veiu á minha casa, e esperou por mim.","seriam oito horas",None),
 ("20:00","esau","Às oito horas parou um coupé á porta.","Às oito horas","Às oito horas parou um _coupé_ á porta"),
 ("20:30","dorian","Lá pelas oito e meia passei por um teatrinho absurdo, com grandes bicos de gás flamejantes e cartazes berrantes.","oito e meia","About half-past eight I passed by an absurd little theatre, with great flaring gas-jets and gaudy play-bills."),
 # 21h
 ("21:00","quincas","Quando Sophia pôde arrancar-se de todo á janella, o relogio de baixo batia nove horas.","batia nove horas",None),
 ("21:00","bras","Vaguei pelas ruas e recolhi-me ás nove horas.","ás nove horas",None),
 ("21:00","dorian","Estou esperando por você na sua biblioteca desde as nove horas.","desde as nove horas","I have been waiting for you in your library ever since nine o'clock."),
 ("21:30","baskerville","Ele me chamou às nove e meia na Trafalgar Square.","às nove e meia","He hailed me at half-past nine in Trafalgar Square."),
 # 22h
 ("22:00","quincas","a segunda é que, todas as noites, ás dez horas, fitasse o Cruzeiro, elle o fitaria tambem, e os pensamentos de ambos iriam achar-se alli juntos, intimos, entre Deus e os homens.","ás dez horas",None),
 ("22:00","semdata","Foi o caso que, na vespera, perto das dez horas da noite, encontrara no Rocio uma dama vestida com simplicidade, vistosa de corpo, e muito embrulhada n'um chale grande.","perto das dez horas da noite",None),
 ("22:00","dracula","Lá está o sino das dez horas tocando.","sino das dez horas","There is the ten o'clock bell ringing."),
 ("22:30","semdata","Foi pelas dez horas e meia que a viuva ali appareceu.","dez horas e meia",None),
 # 23h
 ("23:00","bras","Ás onze horas estava arrependido de não ter ido ao theatro, consultei o relogio, quiz vestir-me, e saír.","Ás onze horas",None),
 ("23:00","fantasma","Não me é permitido morrer antes das onze horas de amanhã à noite.","onze horas de amanhã à noite","I am not allowed to die until eleven o'clock to-morrow evening."),
 ("23:00","dorian","Voltava para casa por volta das onze horas, vindo da casa de Lord Henry, onde tinha jantado, e ia envolto em peles grossas, porque a noite estava fria e enevoada.","por volta das onze horas","He was walking home about eleven o'clock from Lord Henry's, where he had been dining, and was wrapped in heavy furs, as the night was cold and foggy."),
 ("23:30","semdata","Morreu hontem, dous de Janeiro de 1884, ás onze horas e trinta minutos da noite.","ás onze horas e trinta minutos da noite",None),
 ("23:30","baskerville","Holmes, são onze e meia agora e eu vou voltar direto para o meu hotel.","onze e meia","Holmes, it’s half-past eleven now and I am going back right away to my hotel."),
 ("23:45","dracula","Era exatamente um quarto para a meia-noite quando entramos no cemitério, pulando o muro baixo.","um quarto para a meia-noite","It was just a quarter before twelve o'clock when we got into the churchyard over the low wall."),
 ("23:45","fantasma","O relógio da igreja tinha batido quinze para a meia-noite.","quinze para a meia-noite","The church-clock had struck a quarter to twelve"),
]

# Rodadas 1 e 2 da pesquisa (14/12/2026): trechos conferidos no texto original.
# Verne traduzido do francês e Kafka do alemão; o original fica no último campo.
C += [
 ("09:45","semdata","São nove horas e tres quartos.","nove horas e tres quartos","São nove horas e tres quartos"),
 # Machado, "As bodas de Luís Duarte"
 ("18:15","meianoite","Eram seis horas e um quarto; nada de carros; algumas pessoas ja estavam impacientes.","seis horas e um quarto",None),
 ("18:20","meianoite","Ás seis e vinte minutos ouviu-se um rumor de rodas; Rodrigo correu á janella: era um tilbury.","Ás seis e vinte minutos",None),
 ("18:25","meianoite","Ás seis e vinte e cinco minutos todos suppozeram ouvir o rumor dos carros.","Ás seis e vinte e cinco minutos",None),
 ("18:38","meianoite","Ás seis horas e trinta e oito minutos appareceram os carros.","Ás seis horas e trinta e oito minutos",None),
 # Aluísio Azevedo, O cortiço
 ("03:30","cortico","Tres e meia da madrugada. «Parecia impossivel!»","Tres e meia da madrugada",None),
 ("04:00","cortico","Mourejava a valer, mas de cara alegre; ás quatro da madrugada estava já na faina de todos os dias, aviando o café para os freguezes.","ás quatro da madrugada",None),
 ("05:00","cortico","Eram cinco horas da manhã e o cortiço acordava, abrindo, não os olhos, mas a sua infinidade de portas e janellas alinhadas.","Eram cinco horas da manhã",None),
 ("12:00","cortico","Meio dia em ponto. O sol estava a pino; tudo reverberava á luz irreconciliavel de dezembro, n'um dia sem nuvens.","Meio dia em ponto",None),
 # Lima Barreto
 ("15:40","policarpo","Não gastava nesses passos nem mesmo uma hora, de fórma que, ás 3 e 40, por ahi assim, tomava o bonde, sem erro de um minuto.","ás 3 e 40",None),
 ("16:15","policarpo","Como de habito, Polycarpo Quaresma, mais conhecido por major Quaresma, bateu em casa ás 4 e 15 da tarde.","ás 4 e 15 da tarde",None),
 ("16:30","policarpo","A vizinhança já lhe conhecia os habitos e tanto que, na casa do Capitão Claudio, onde era costume jantar-se ahi pelas quatro e meia, logo que o viam passar, a dona, gritava á criada: «Alice, olha que são horas; o Major Quaresma já passou».","ahi pelas quatro e meia",None),
 # Machado, Quincas Borba
 ("16:30","quincas","Mas não é tão tarde assim, continuou Rubião vendo o relogio; são quatro horas e meia.","são quatro horas e meia",None),
 # Eça e Ortigão
 ("03:30","sintra","Ora da minha casa, d'onde saiu ás tres, até casa d'elle, onde entrou ás tres e meia, o caminho que é longo, occupa justamente este espaço de tempo.","ás tres e meia",None),
 ("19:15","sintra","Pude ver as horas no meu relogio. Eram sete e um quarto.","Eram sete e um quarto",None),
 # Graciliano Ramos
 ("01:30","bernardo","Uma pancada no relogio da sala de jantar. Que horas seriam? Meia? uma? uma e meia? ou metade de qualquer outra hora?","uma e meia",None),
 # Verne, A volta ao mundo em 80 dias (do francês)
 ("08:23","volta","Lá estavam todos os detalhes do serviço: o chá e as torradas das oito e vinte e três, a água para a barba das nove e trinta e sete, o penteado das dez menos vinte.","oito e vinte e três","tous les détails du service, le thé et les rôties de huit heures vingt-trois, l'eau pour la barbe de neuf heures trente-sept, la coiffure de dix heures moins vingt, etc."),
 ("09:37","volta","Lá estavam todos os detalhes do serviço: o chá e as torradas das oito e vinte e três, a água para a barba das nove e trinta e sete, o penteado das dez menos vinte.","nove e trinta e sete","tous les détails du service, le thé et les rôties de huit heures vingt-trois, l'eau pour la barbe de neuf heures trente-sept, la coiffure de dix heures moins vingt, etc."),
 ("09:40","volta","Lá estavam todos os detalhes do serviço: o chá e as torradas das oito e vinte e três, a água para a barba das nove e trinta e sete, o penteado das dez menos vinte.","dez menos vinte","tous les détails du service, le thé et les rôties de huit heures vingt-trois, l'eau pour la barbe de neuf heures trente-sept, la coiffure de dix heures moins vingt, etc."),
 ("11:22","volta","— Que horas são no seu relógio? — Onze e vinte e dois, respondeu Passepartout, tirando das profundezas do bolso do colete um enorme relógio de prata.","Onze e vinte e dois","--Quelle heure avez-vous? --Onze heures vingt-deux, répondit Passepartout, en tirant des profondeurs de son gousset une énorme montre d'argent."),
 ("11:29","volta","Portanto, a partir deste momento, onze e vinte e nove da manhã desta quarta-feira, 2 de outubro de 1872, o senhor está a meu serviço.","onze e vinte e nove da manhã","Donc, à partir de ce moment, onze heures vingt-neuf du matin, ce mercredi 2 octobre 1872, vous êtes à mon service."),
 ("19:25","volta","Às sete e vinte e cinco, Phileas Fogg, depois de ganhar uns vinte guinéus no uíste, despediu-se de seus honrados colegas e deixou o Reform-Club.","Às sete e vinte e cinco","À sept heures vingt-cinq, Phileas Fogg, après avoir gagné une vingtaine de guinées au whist, prit congé de ses honorables collègues, et quitta le Reform-Club."),
 ("20:20","volta","Às oito e vinte, o cabriolé parou diante do portão da estação.","Às oito e vinte","À huit heures vingt, le cab s'arrêta devant la grille de la gare."),
 ("20:40","volta","Às oito e quarenta, Phileas Fogg e seu criado tomaram lugar no mesmo compartimento. Às oito e quarenta e cinco, ouviu-se um apito, e o trem se pôs em marcha.","Às oito e quarenta","À huit heures quarante, Phileas Fogg et son domestique prirent place dans le même compartiment. À huit heures quarante-cinq, un coup de sifflet retentit, et le train se mit en marche."),
 ("20:45","volta","Às oito e quarenta, Phileas Fogg e seu criado tomaram lugar no mesmo compartimento. Às oito e quarenta e cinco, ouviu-se um apito, e o trem se pôs em marcha.","Às oito e quarenta e cinco","À huit heures quarante, Phileas Fogg et son domestique prirent place dans le même compartiment. À huit heures quarante-cinq, un coup de sifflet retentit, et le train se mit en marche."),
 ("20:45","volta","Devo estar de volta a Londres, neste mesmo salão do Reform-Club, no sábado, 21 de dezembro, às oito e quarenta e cinco da noite.","às oito e quarenta e cinco da noite","je devrai être de retour à Londres, dans ce salon même du Reform-Club, le samedi 21 décembre, à huit heures quarante-cinq du soir"),
 # Verne, Ao redor da Lua (do francês)
 ("01:17","lua","Naquele momento (era uma hora e dezessete minutos da manhã), o tenente Bronsfield se preparava para deixar o quarto de vigia e voltar à cabine, quando sua atenção foi atraída por um silvo distante e totalmente inesperado.","uma hora e dezessete minutos da manhã","En ce moment--il était une heure dix-sept minutes du matin--le lieutenant Bronsfield se disposait à quitter le quart et à regagner sa cabine, quand son attention fut attirée par un sifflement lointain et tout à fait inattendu."),
 ("22:37","lua","— Sim, respondeu Nicholl. Dez horas, trinta e sete minutos e seis segundos.","Dez horas, trinta e sete minutos","--Oui, répondit Nicholl. Dix heures trente-sept minutes et six secondes."),
 # Wilkie Collins
 ("01:25","pedra","A cabeça dele caiu sobre as almofadas do sofá. Era então uma e vinte e cinco.","uma e vinte e cinco","His head fell on the sofa cushions. It was then twenty-five minutes past one o'clock."),
 # Kafka (do alemão)
 ("06:45","metamorfose","— Gregor — chamou alguém (era a mãe) —, são quinze para as sete. Você não ia viajar?","quinze para as sete","»Gregor,« rief es – es war die Mutter –, »es ist dreiviertel sieben. Wolltest du nicht wegfahren?«"),
 ("07:10","metamorfose","Logo teria de se decidir de vez, pois faltavam cinco minutos para as sete e quinze, quando tocaram a campainha da porta.","faltavam cinco minutos para as sete e quinze","denn es war in fünf Minuten einviertel acht, -- als es an der Wohnungstür läutete."),
 ("07:15","metamorfose","Antes que o relógio bata sete e quinze, preciso de qualquer jeito ter saído da cama por completo.","bata sete e quinze","»Ehe es einviertel acht schlägt, muß ich unbedingt das Bett vollständig verlassen haben."),
 # Stoker
 ("06:46","dracula","Saí de Munique às 8h35 da noite, em 1º de maio, e cheguei a Viena cedo na manhã seguinte; devia ter chegado às 6h46, mas o trem atrasou uma hora.","às 6h46","Left Munich at 8:35 P. M., on 1st May, arriving at Vienna early next morning; should have arrived at 6:46, but train was an hour late."),
 ("20:35","dracula","Saí de Munique às 8h35 da noite, em 1º de maio, e cheguei a Viena cedo na manhã seguinte; devia ter chegado às 6h46, mas o trem atrasou uma hora.","às 8h35 da noite","Left Munich at 8:35 P. M., on 1st May, arriving at Vienna early next morning; should have arrived at 6:46, but train was an hour late."),
 ("13:20","dracula","Ele vai levar tempo para chegar aqui (veja, é uma e vinte) e ainda falta um bocado até que possa vir, por mais depressa que venha.","é uma e vinte","It will take him time to arrive here--see, it is twenty minutes past one--and there are yet some times before he can hither come, be he never so quick."),
 # Conan Doyle
 ("07:15","aventuras","Como o relógio sobre a lareira me mostrava que eram apenas sete e quinze, pisquei para ele com alguma surpresa, e talvez com um pouco de ressentimento, pois eu mesmo era regrado nos meus hábitos.","apenas sete e quinze","as the clock on the mantelpiece showed me that it was only a quarter-past seven, I blinked up at him in some surprise, and perhaps just a little resentment, for I was myself regular in my habits."),
 ("23:15","aventuras","Há um trem de Paddington que o deixaria lá por volta das 11h15.","por volta das 11h15","There is a train from Paddington which would bring you there at about 11:15."),
 # Dickens
 ("14:20","drood","— Acertei o seu relógio para as duas e vinte, Mr. Drood. Recomendo que não o deixe parar, senhor.","as duas e vinte","Twenty minutes past two, Mr. Drood, I set your watch at. Let me recommend you not to let it run down, sir."),
 ("08:40","esperancas","Vi que o relógio dela tinha parado às vinte para as nove, e que um relógio da sala tinha parado às vinte para as nove.","às vinte para as nove","saw that her watch had stopped at twenty minutes to nine, and that a clock in the room had stopped at twenty minutes to nine."),
 # Woolf
 ("11:30","dalloway","Os últimos tremores da grande voz retumbante ainda sacudiam o ar em volta dele; a meia hora; ainda cedo; só onze e meia ainda.","só onze e meia ainda","Still the last tremors of the great booming voice shook the air round him; the half-hour; still early; only half-past eleven still."),
 ("11:30","dalloway","Não, são exatamente onze e meia, ela diz.","exatamente onze e meia","No, it is precisely half-past eleven, she says."),
 ("11:45","dalloway","Enquanto ele estava sentado, sorrindo para o morto de terno cinza, bateu o quarto: quinze para o meio-dia.","quinze para o meio-dia","As he sat smiling at the dead man in the grey suit the quarter struck--the quarter to twelve."),
 ("12:00","dalloway","Era meio-dia em ponto; meio-dia pelo Big Ben, cuja badalada se espalhou pela parte norte de Londres.","meio-dia em ponto","It was precisely twelve o'clock; twelve by Big Ben; whose stroke was wafted over the northern part of London"),
 ("13:30","dalloway","Um relógio comercial, pendurado sobre uma loja da Oxford Street, anunciou, cordial e fraterno, como se fosse um prazer para os senhores Rigby e Lowndes dar a informação de graça, que era uma e meia.","que era uma e meia","a commercial clock, suspended above a shop in Oxford Street, announced, genially and fraternally, as if it were a pleasure to Messrs. Rigby and Lowndes to give the information gratis, that it was half-past one."),
 # Joyce
 ("16:30","ulisses","Engraçado, meu relógio parou às quatro e meia.","parou às quatro e meia","Funny my watch stopped at half past four."),
 ("20:00","ulisses","Ele disse que sentia muito, o relógio dele tinha parado, mas achava que já devia passar das oito, porque o sol tinha se posto.","passar das oito","he said he was very sorry his watch was stopped but he thought it must be after eight because the sun was set."),
]

# Rodada 3 (14/12/2026): livros da estante da Milena em domínio público, conferidos no texto integral.
C += [
 ("00:00","sonho","A língua de ferro da meia-noite já contou doze.","meia-noite","The iron tongue of midnight hath told twelve."),
 # Hardy
 ("03:00","jude","Como Jude tinha de se levantar às três da manhã para aquecer o forno e preparar o pão que entregava mais tarde, era obrigado a ir para a cama logo depois de pôr o fermento.","às três da manhã","As Jude had to get up at three o'clock in the morning to heat the oven, and mix and set in the bread that he distributed later in the day, he was obliged to go to bed at night immediately after laying the sponge"),
 ("06:30","jude","Às seis e meia, hora marcada com o açougueiro, a água ferveu, e a mulher de Jude desceu a escada.","Às seis e meia","At half-past six, the time of appointment with the butcher, the water boiled, and Jude's wife came downstairs."),
 ("08:40","jude","Às vinte para as nove ela atravessou, com um chapéu leve jogado na cabeça, e ele a observou como a uma curiosidade.","Às vinte para as nove","At twenty minutes to nine she did cross, a light hat tossed on her head; and he watched her as a curiosity."),
 ("12:30","jude","Por volta do meio-dia e meia ouviram-se passos no cascalho lá fora.","meio-dia e meia","About half-past twelve there came footsteps on the gravel without."),
 ("21:15","jude","Às nove e quinze as setenta se levantaram para cantar o hino da noite e depois se ajoelharam para as orações.","Às nove e quinze","At a quarter past nine the seventy stood up to sing the \u201cEvening Hymn,\u201d and then knelt down to prayers."),
 ("22:35","jude","Ela olhou o relógio. Eram vinte e cinco para as onze.","vinte e cinco para as onze","She looked at the clock. It was twenty-five minutes to eleven."),
 ("23:45","jude","Quando Phillotson subiu, cansado da trabalheira das listas de presença, eram quinze para a meia-noite.","quinze para a meia-noite","When Phillotson arrived upstairs, weary with the drudgery of the attendance-numbers, it was a quarter to twelve o'clock."),
 ("00:55","jude","Era quase uma da manhã quando as folhas, as capas e as encadernações de Jeremy Taylor, Butler, Doddridge, Paley, Pusey, Newman e os demais viraram cinzas.","quase uma da manhã","It was nearly one o'clock in the morning before the leaves, covers, and binding of Jeremy Taylor, Butler, Doddridge, Paley, Pusey, Newman and the rest had gone to ashes"),
 ("01:55","jude","Ele esqueceu o tempo e o lugar e, quando voltou a si e subiu para descansar, eram quase duas horas.","quase duas horas","He forgot time and place, and when he remembered himself and ascended to rest it was nearly two o'clock."),
 # Dostoiévski, O jogador
 ("07:00","jogador","Deviam ser umas sete da manhã quando acordei.","umas sete da manhã","It must have been about seven o'clock in the morning when I awoke."),
 ("13:00","jogador","Todos os dias ela entrava no cassino à uma hora em ponto e saía às duas, jogando exatamente uma hora.","à uma hora em ponto","everyday, she entered the Casino at one o'clock precisely, and departed at two\u2014thus playing for exactly one hour."),
 ("20:30","jogador","— E que horas são agora? — Oito e meia.","Oito e meia","\u201cAnd what is the time now?\u201d \u201cHalf-past eight.\u201d"),
 ("21:30","jogador","— O próximo trem sai às 9h30, madame — intervim, para conter a agitação dela.","às 9h30","\u201cThe next train leaves at 9:30, Madame,\u201d I interposed, with a view to checking her agitation."),
 ("23:00","jogador","Agora são onze da noite, e estou sentado no meu quarto, pensando.","onze da noite","The time is now eleven o'clock in the evening, and I am sitting in my room and thinking."),
 ("23:15","jogador","Eram onze e quinze quando entrei no cassino num estado de esperança (e, ao mesmo tempo, de agitação) como nunca tinha sentido.","onze e quinze","The time was a quarter past eleven o'clock when I entered the Casino in such a state of hope (though, at the same time, of agitation) as I had never before experienced."),
 ("03:00","jogador","Aluguei um quarto, tranquei-me nele e fiquei contando o meu dinheiro até as três da manhã.","até as três da manhã","I went and hired a room, I shut myself up in it, and sat counting my money until three o'clock in the morning."),
 # Dostoiévski, Memórias do subsolo
 ("02:00","subsolo","Em algum lugar atrás de um biombo, um relógio começou a chiar, como se algo o oprimisse, como se alguém o estivesse estrangulando. Depois de um chiado longo demais veio uma badalada estridente, feia e rápida, como se alguém saltasse de repente para a frente. Bateram duas.","Bateram duas","Somewhere behind a screen a clock began wheezing, as though oppressed by something, as though someone were strangling it. After an unnaturally prolonged wheezing there followed a shrill, nasty, and as it were unexpectedly rapid, chime\u2014as though someone were suddenly jumping forward. It struck two."),
 ("16:00","subsolo","Às vezes, nos feriados, eu passeava pelo lado ensolarado da Nevski por volta das quatro da tarde.","por volta das quatro da tarde","Sometimes on holidays I used to stroll along the sunny side of the Nevsky about four o'clock in the afternoon."),
 ("17:25","subsolo","Eram só cinco e vinte e cinco.","cinco e vinte e cinco","It was only twenty-five minutes past five."),
 # Machado, A mão e a luva
 ("00:00","luva","Meia noite estava a pingar; uma pessoa descia de um tibury e batia-lhe á porta.","Meia noite estava a pingar",None),
 ("00:50","luva","— Faz mal, elle é o relogio da vida. Quem o não consulta, anda naturalmente fóra do tempo. Mas que vejo! continuou Mrs. Oswald deitando os olhos para o reloginho de Guiomar. Naquelle outro relogio faltam dez minutos para uma hora!","faltam dez minutos para uma hora",None),
 ("12:00","luva","A aurora para os dous academicos coincidiu com as badaladas do meio dia, o que não admira, pois só adormeceram quando ella começava a apagar as estrellas.","as badaladas do meio dia",None),
 ("21:00","luva","Eram nove horas da noite; Luiz Alves recolhia-se para casa, justamente no occasião em que Estevão o ia procurar; encontraram-se á porta.","Eram nove horas da noite",None),
 # Austen
 ("21:55","austen","Quando chegamos a Ashburnham, eram quase dez horas, uma hora e meia mais tarde do que nos tinham pedido; mas Lady Greville é elegante demais (ou se julga assim) para ser pontual.","quase dez horas","When we arrived at Ashburnham, it was nearly ten o'clock, which was an hour and a half later than we were desired to be there; but Lady Greville is too fashionable (or fancies herself to be so) to be punctual."),
 # Cervantes
 ("15:00","quixote","O calor, e o dia em que lá chegaram, eram desses do mês de agosto, quando naquelas bandas o ardor costuma ser muito grande; a hora, três da tarde.","três da tarde","El calor, y el día que allí llegaron, era de los del mes de agosto, que por aquellas partes suele ser el ardor muy grande; la hora, las tres de la tarde"),
]

# Obras protegidas: só resumo nosso da cena, nunca trecho. (hora, obra, resumo, destaque, status da conferência)
R = [
 ("03:00","nemesis","Às três da manhã, um menino cambaleia até o banheiro do chalé Comanche, no acampamento de verão.","três da manhã","❓"),
 ("13:30","estrangeiro","Por volta de uma e meia, Raymond volta com Masson, de braço enfaixado, e não há quem o faça rir.","uma e meia","✅"),
 ("14:00","estrangeiro","Meursault pega o ônibus das duas horas para Marengo, onde vai velar a mãe.","ônibus das duas horas","✅"),
 ("14:27","admiravel","Os quatro mil relógios elétricos do Centro de Bloomsbury marcam duas e vinte e sete, e a colmeia trabalha a todo vapor.","duas e vinte e sete","✅"),
 ("14:30","maus","Vladek se espanta que já sejam duas e meia, com louça, jantar e comprimidos ainda por fazer.","duas e meia","❓"),
 ("15:00","nausea","Às três da tarde, Roquentin sente a hora esquisita do dia: tarde demais ou cedo demais para qualquer coisa.","três da tarde","✅"),
 ("15:47","moyes","No relato que Lou encontra, a morte assistida de um rapaz fica registrada às 15h47.","15h47","❓"),
 ("16:00","admiravel","Os relógios do Centro batem quatro ao mesmo tempo, e vozes sem corpo chamam pelos alto-falantes.","batem quatro","❓"),
 ("18:20","lahiri","Quando a mãe de Eliot chega, às seis e vinte, a sra. Sen já sumiu com todos os sinais de que esteve picando legumes.","às seis e vinte","❓"),
 ("18:30","rum","Às seis e meia, o narrador sai do bar para a avenida, que escurece fresca e elegante.","Às seis e meia","❓"),
 ("21:00","pereira","Já são nove horas quando Pereira veste o paletó cinza e sai rumo à Praça da Alegria.","nove horas","❓"),
 ("21:30","maus","Às nove e meia da noite, Art sai para a consulta com Pavel, o analista que atende à noite.","nove e meia da noite","❓"),
 ("22:00","annefrank","Anne conta que o inquilino do andar de cima não ia embora de jeito nenhum e ficou até as dez da noite.","até as dez da noite","✅"),
]

# Rodada 4 (14/12/2026): a madrugada. Texto integral no Project Gutenberg.
C += [
 # português, grafia da edição
 ("02:00","maias","Eram duas horas da manhã quando Ega recolheu da soirée, onde por fim se divertira n'uma desesperada flirtação com a baroneza d'Alvim, que á ceia, depois do champagne, vencida por tanta graça e tanta audacia, lhe tinha dado duas rosas.","Eram duas horas da manhã",None),
 ("02:15","maias","— Duas horas e um quarto! exclamou Taveira, que olhara o relogio. E eu aqui, empregado publico, tendo deveres para com o Estado, logo ás dez horas da manhã.","Duas horas e um quarto",None),
 ("03:00","amaro","Eram ás vezes tres horas da manhã, e ainda passeava no quarto, fallando só.","tres horas da manhã",None),
 ("05:00","ateneu","A sineta, tocando a despertar, livrou-me da angustia. Cinco horas da manhã.","Cinco horas da manhã",None),
 ("03:30","quincas","Uma, duas, tres horas... Sophia ao longe, os latidos do cão embaixo... O somno esquivo... Onde iam já as tres horas? Tres e meia...","Tres e meia",None),
 ("02:00","reliquias","Recolheu-se á sua. Não dormiu antes das duas horas da manhã, e não foi para repouso, senão para agitação maior e nova.","duas horas da manhã",None),
 ("05:30","aires","— Você não imagina; acordei ás cinco e meia para me vestir e estar cedo em S. João Baptista.","ás cinco e meia",None),
 # tradução nossa
 ("00:30","morro","— Sabe que horas são? Meia-noite e meia. Vamos, vamos para a cama! Não adianta mais esperar por aquele rapaz tolo.","Meia-noite e meia","Do you know what o'clock it is? Half-past twelve. Come, come to bed! there's no use waiting any longer on that foolish boy"),
 ("00:30","idiota","— Sabe que horas são? — N... não! — Meia-noite e meia. Nós sempre deitamos antes da uma.","Meia-noite e meia","\u201cDo you know what time it is?\u201d \u201cN\u2014no!\u201d \u201cHalf-past twelve. We are always in bed by one.\u201d"),
 ("00:30","dorian","Quando chegou em casa, por volta de meia-noite e meia, viu um telegrama sobre a mesa do vestíbulo.","meia-noite e meia","When he arrived home, about half-past twelve o'clock, he saw a telegram lying on the hall table."),
 ("00:45","memorias_holmes","— Veja, o senhor começa assim: \u2018Considerando que, por volta de quinze para a uma da madrugada de terça-feira, houve uma tentativa\u2019, e assim por diante. Na verdade, foi às quinze para a meia-noite.","quinze para a uma","You see you begin, \u2018Whereas, at about a quarter to one on Tuesday morning an attempt was made,\u2019 and so on. It was at a quarter to twelve, as a matter of fact."),
 ("01:10","pedra","Era agora uma e dez. Eu ouvia, no silêncio mortal, o gotejar suave da chuva e a passagem trêmula do ar da noite entre as árvores.","uma e dez","It was now ten minutes past one. I heard, through the dead silence, the soft drip of the rain and the tremulous passage of the night air through the trees."),
 ("01:30","tess","À uma e meia, a sra. Durbeyfield entrou no quarto grande onde Tess e todos os irmãozinhos dormiam.","À uma e meia","At half-past one Mrs Durbeyfield came into the large bedroom where Tess and all her little brothers and sisters slept."),
 ("02:10","dorian","— Que horas são? — Duas e dez, senhor — respondeu o criado, olhando o relógio e piscando.","Duas e dez","\u201cWhat time is it?\u201d \u201cTen minutes past two, sir,\u201d answered the man, looking at the clock and blinking."),
 ("02:30","volta_holmes","Já tinham batido as duas e meia, e era a hora mais escura, a que antecede a aurora, quando nos sobressaltamos todos com um estalo baixo mas seco que veio do lado do portão.","as duas e meia","Half-past two had chimed, and it was the darkest hour which precedes the dawn, when we all started as a low but sharp click came from the direction of the gate."),
 ("02:55","baskerville","Fiquei acordado com Sir Henry no quarto dele até quase três da manhã, mas não ouvimos som algum, a não ser o relógio que batia na escada.","quase três da manhã","I sat up with Sir Henry in his rooms until nearly three o'clock in the morning, but no sound of any sort did we hear except the chiming clock upon the stairs."),
 ("03:00","bleak","Eram três da manhã quando as casas dos arredores de Londres enfim começaram a afastar o campo e a nos cercar de ruas.","três da manhã","It was three o'clock in the morning when the houses outside London did at last begin to exclude the country and to close us in with streets."),
 ("03:00","dalloway","Pois bem, pensou Clarissa lá pelas três da manhã, lendo o barão de Marbot porque não conseguia dormir, isso prova que ela tem coração.","três da manhã","Well, thought Clarissa about three o'clock in the morning, reading Baron Marbot for she could not sleep, it proves she has a heart."),
 ("03:30","volta_holmes","Abbey Grange, Marsham, Kent, 3h30 da manhã. Meu caro Sr. Holmes, ficaria muito contente com a sua ajuda imediata.","3h30 da manhã","Abbey Grange, Marsham, Kent, 3:30 A.M. MY DEAR MR. HOLMES: I should be very glad of your immediate assistance"),
 ("03:33","ulisses","Terça-feira, 21 de junho: nascer do sol às 3h33, pôr do sol às 20h29.","nascer do sol às 3h33","Tuesday, 21 June (S. Aloysius Gonzaga), sunrise 3.33 a.m., sunset 8.29 p.m."),
 ("04:25","aventuras","Enquanto me vestia, olhei o relógio. Não admirava que ninguém estivesse de pé: eram quatro e vinte e cinco.","quatro e vinte e cinco","As I dressed I glanced at my watch. It was no wonder that no one was stirring. It was twenty-five minutes past four."),
 ("04:30","karamazov","Mas venha sem falta, mesmo que seja às três da noite, às quatro, às quatro e meia... Mandem me acordar, me sacudir, se eu não levantar...","às quatro e meia","But be sure to come, even if it's at three o'clock at night, at four, at half-past four.... Tell them to wake me, to wake me, to shake me, if I don't get up...."),
 ("04:46","ulisses","Um relógio de mármore raiado de Connemara, parado na hora das 4h46 da manhã de 21 de março de 1896, presente de casamento de Matthew Dillon.","4h46 da manhã","A timepiece of striated Connemara marble, stopped at the hour of 4.46 a.m. on the 21 March 1896, matrimonial gift of Matthew Dillon"),
 ("05:00","idiota","Às cinco da manhã ele dormia; era outubro, e às cinco da manhã fazia frio e escuro.","Às cinco da manhã","At five o'clock in the morning he was asleep\u2014it was October, and at five in the morning it was cold and dark."),
 ("05:30","eyre","Já eram cinco e meia, e o sol estava a ponto de nascer; mas encontrei a cozinha ainda escura e silenciosa.","cinco e meia","It was by this time half-past five, and the sun was on the point of rising; but I found the kitchen still dark and silent."),
 # achados de dia, na mesma varredura
 ("12:50","esperancas","Faltavam só dez minutos para a uma, e começamos a procurar a fumaça do vapor.","dez minutos para a uma","By that time it wanted but ten minutes of one o'clock, and we began to look out for her smoke."),
 ("16:40","pedra","Eram vinte para as cinco quando paramos diante do banco, na Lombard Street.","vinte para as cinco","It was twenty minutes to five when we drew up before the bank in Lombard Street."),
]

# Rodada 5 (14/12/2026): das 10h às 11h, e o que a varredura achou à noite.
C += [
 ("10:15","dracula","Venha hoje pelo trem das dez e quinze, se puder pegá-lo. Posso recebê-lo a qualquer hora.","trem das dez e quinze","Come to-day by quarter-past ten train if you can catch it. Can see you any time you call."),
 ("10:30","aires","Quem sabe se a esta hora (dez e meia da manhã) não estará ella em caza, com espanto da familia e da visinhança, deante do piano aberto, a começar alguma cousa que não toca ha muito?","dez e meia da manhã",None),
 ("10:30","basilio","Mas ás dez e meia começou a estar nervosa: ás onze chamou Joanna, «que fosse saber se o carteiro passára».","ás dez e meia",None),
 ("10:30","aventuras","— São dez e meia agora. — Sim, e não tenho dúvida de que é ela tocando a campainha.","dez e meia","\u201cIt is half-past ten now.\u201d \u201cYes, and I have no doubt that is her ring.\u201d"),
 ("10:30","idiota","Numa bela manhã, por volta das dez e meia, Varvara Ardalionovna, ou seja, a sra. Ptítsina, que tinha saído para visitar uma amiga, voltou para casa num estado de considerável abatimento.","por volta das dez e meia","one fine morning at about half-past ten o'clock, Varvara Ardalionovna, otherwise Mrs. Ptitsin, who had been out to visit a friend, returned home in a state of considerable mental depression."),
 ("10:30","volta","Eram então dez e meia. — Mas esse paquete não vai chegar! — exclamou ele, ao ouvir bater o relógio do porto.","dez e meia","Il était alors dix heures et demie. «Mais il n'arrivera pas, ce paquebot! s'écria-t-il en entendant sonner l'horloge du port."),
 # noite
 ("22:15","memorias_holmes","Eram dez e quinze quando ela fechou o livro, trancou as venezianas e se recolheu.","dez e quinze","It was quarter-past ten when she closed her book, fastened the shutters, and retired."),
 ("22:20","lua","— Meus amigos — disse ele —, são dez e vinte. Às dez e quarenta e sete, Murchison vai lançar a faísca elétrica pelo fio ligado à carga da Columbiad.","são dez e vinte","«Mes amis, dit-il, il est dix heures vingt. A dix heures quarante-sept, Murchison lancera l'étincelle électrique sur le fil qui communique avec la charge de la Columbiad."),
 ("22:30","perdicao","Ás dez horas e meia da noite d'aquelle dia, tres vultos convergiram para o local, raro frequentado, em que se abria a porta do quintal de Thadeu de Albuquerque.","Ás dez horas e meia da noite",None),
 ("22:30","ateneu","Pelas dez e meia, o director, antes de sair para casa, veio vêr-nos.","Pelas dez e meia",None),
 ("22:30","drood","São dez e meia no relógio da catedral quando ele sai de novo para o recinto; demora-se e olha em volta.","dez e meia no relógio da catedral","It is half-past ten by the Cathedral clock when he walks out into the Precincts again; he lingers and looks about him"),
 ("22:42","lua","— Dez e quarenta e dois! — disse Nicholl. — Só faltam cinco minutos! — respondeu Barbicane.","Dez e quarenta e dois","--Dix heures quarante deux! dit Nicholl. --Plus que cinq minutes! répondit Barbicane."),
 ("22:45","perdicao","Pouco depois ergueu-se, e sahiu da sala. Eram dez horas e tres quartos.","dez horas e tres quartos",None),
 ("22:47","lua","— Meus amigos — disse ele —, são dez e vinte. Às dez e quarenta e sete, Murchison vai lançar a faísca elétrica pelo fio ligado à carga da Columbiad.","Às dez e quarenta e sete","«Mes amis, dit-il, il est dix heures vingt. A dix heures quarante-sept, Murchison lancera l'étincelle électrique sur le fil qui communique avec la charge de la Columbiad."),
 ("23:20","pedra","Eram onze e vinte, pelo meu relógio, quando os preparativos terminaram.","onze e vinte","It was twenty minutes past eleven, by my watch, when the preparations were completed"),
 ("23:20","mulher_branco","Eram então onze e vinte: tarde o bastante para o conde se livrar de mim com a desculpa de que estava na cama.","onze e vinte","It was then twenty minutes past eleven\u2014late enough to make it quite easy for the Count to get rid of me by the excuse that he was in bed."),
]

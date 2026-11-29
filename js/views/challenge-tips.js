// Use the condition ID, not its category: similar-looking objectives often count different actions.
const tips = [
  [
    'ab_no_ult',
    'Как только откроется ультимейт, оставь его готовым. Заранее выбери другую кнопку для привычного комбо.',
    'Once your ultimate unlocks, leave it ready. Pick a different ability for the combo you normally use.',
  ],
  [
    'ab_ult_only',
    'Перед разменом выбери позицию для стрельбы: не начинай комбо с кнопок 1–3, даже если ульта на перезарядке.',
    'Choose a firing position before trading. Do not open a fight with slots 1–3, even while the ultimate is on cooldown.',
  ],
  [
    'ab_rotate',
    'После каждого применения называй следующую кнопку. Если она недоступна, дождись её, а не перескакивай на другую.',
    'Call out the next slot after each cast. If it is unavailable, wait rather than skipping ahead.',
  ],
  [
    'it_active',
    'В магазине проверь, что у предмета есть именно активация. Пассивное срабатывание после выстрела или попадания не делает его активным.',
    'Check for an activation in the shop. A passive effect triggered by shooting or hitting does not make an item active.',
  ],
  [
    'it_no_heal',
    'До выхода отметь свои лечащие кнопки и вычеркни лечащие покупки. Помощь союзника сама по себе не нарушает правило.',
    'Identify your own healing buttons before leaving and cross healing items off your list. Healing from a teammate is allowed.',
  ],
  [
    'it_cheap',
    'Проверь тир улучшения до оплаты: дешёвый компонент не делает его улучшение предметом T1 или T2.',
    'Check the tier of each upgrade before paying. Owning a cheap component does not make its upgrade tier 1 or 2.',
  ],
  [
    'it_one_branch',
    'Назови ветку перед первой покупкой. Проверяй значок ветки у каждого улучшения, а не только у первого предмета.',
    'Name your branch before the first purchase. Check the branch symbol for every upgrade, not just the first item.',
  ],
  [
    'gp_nomap',
    'Проси союзника голосом сообщать, кто пропал с линии и откуда подходит. Ориентируйся по видимым постройкам, не открывая мини-карту.',
    'Ask an ally to call missing opponents and approaches. Navigate by visible structures rather than checking the minimap.',
  ],
  [
    'gp_nojump',
    'Выбери наземный маршрут до линии и магазина. Если уступ требует прыжка, обойди его пешком.',
    'Plan a ground route to lane and shop. Walk around ledges that would require a jump.',
  ],
  [
    'gp_nohead',
    'Держи прицел ниже плеч. Если видна только голова, смени угол вместо выстрела.',
    'Keep the crosshair below shoulder level. If only the head is exposed, change angle instead of firing.',
  ],
  [
    'gp_melee',
    'Убери выстрел из привычного начала размена. Подойди через укрытие и используй ближний бой или способности.',
    'Skip your usual opening shot. Approach through cover and use melee or abilities instead.',
  ],
  [
    'gp_ally',
    'Выбери одного союзника и проверяй его позицию перед каждым уходом с линии. Согласуй следующую остановку.',
    'Pick one ally and check their position before leaving lane. Agree on the next stop.',
  ],
  [
    'gp_nobuy',
    'Запланируй покупку заранее, но проверь часы перед оплатой: пока не наступило 10:00, души остаются у тебя.',
    'Plan your purchase, but check the clock before paying. Keep the souls until 10:00.',
  ],
  [
    'gp_nozip',
    'До выхода найди пеший путь на линию. При возвращении из базы не цепляйся за трос по привычке.',
    'Find a walking route to lane before leaving. Do not grab the line out of habit on your way back from base.',
  ],
  [
    'gp_noads',
    'Начни с короткой дистанции, где можешь вести цель от бедра. Перед очередью не нажимай кнопку прицеливания.',
    'Start close enough to track the target from the hip. Leave the aim-down-sights button untouched before firing.',
  ],
  [
    'go_lasthits',
    'Следи за одним ослабленным солдатом и оставляй патрон на добивание. Считай именно последние попадания по солдатам, не сферы.',
    'Track a weakened trooper and save a shot for the finish. Count the trooper last hits, not the orbs.',
  ],
  [
    'go_parry',
    'Смотри на замах и парируй до контакта. Прибавляй единицу только после успешного парирования, а не после каждого нажатия.',
    'Watch the wind-up and parry before contact. Count successful parries, not button presses.',
  ],
  [
    'go_walker',
    'Присоединись к волне, которая уже давит Walker, и участвуй в его сносе. Не подменяй его ближайшим Guardian.',
    'Join a wave already pressuring a Walker and help take it down. A nearby Guardian is a different objective.',
  ],
  [
    'go_guardian',
    'После первого снесённого Guardian запомни линию и перейди к следующему. Не жди последнего удара, чтобы начать помогать.',
    'Note the lane of the first Guardian you helped destroy and rotate to another. Start helping before the last hit.',
  ],
  [
    'go_zero_death',
    'Перед разменом выбери путь назад. Сохрани возможность отступить, даже если сопернику остаётся одно попадание.',
    'Choose an exit before trading. Keep a way out even when the enemy is one hit from defeat.',
  ],
  [
    'go_headshots',
    'Выбери цель с предсказуемым движением и стреляй короткими очередями на высоте головы. Считай попадания, а не попытки.',
    'Choose a target moving predictably and fire short bursts at head height. Count hits rather than attempts.',
  ],
  [
    'go_assists',
    'Помоги напарнику до гибели его цели. После боя смотри колонку содействий: собственные убийства в десятку не входят.',
    'Help a teammate before their target falls. Check assists after the fight: your own kills do not count toward ten.',
  ],
  [
    'go_souls',
    'Сочетай добивания на линии с короткими заходами к нейтралам. Считай заработанное вместе с уже потраченным, а не только остаток в кошельке.',
    'Combine lane last hits with short trips to neutral camps. Track total earnings including purchases, not just unspent souls.',
  ],
  [
    'tm_blind',
    'До выбора покажи другу доступных героев и дождись его решения. Не заменяй назначенного героя своим любимым.',
    'Show your friend the available heroes and let them choose before you lock in.',
  ],
  [
    'tm_roles',
    'До старта назовите роль каждого. Если двое выбрали одно и то же, распределите обязанности заново до выхода на линию.',
    'Name everyone’s role before starting. Resolve duplicate choices before heading to lane.',
  ],
  [
    'tm_shared',
    'Составьте общий список покупок и сверяйте следующее название перед оплатой. Не берите личную замену, если друг ещё копит.',
    'Agree on one shopping list and check the next name before buying. Do not substitute another item while a friend is saving.',
  ],
  [
    'tm_follow',
    'Назначьте ведущего до выхода. Пусть он объявляет повороты и отход заранее, чтобы остальным не пришлось угадывать маршрут.',
    'Choose the leader before leaving. Have them call turns and retreats early so the others can follow.',
  ],
  [
    'tm_noping',
    'Договоритесь о коротких голосовых командах для атаки и отхода. Если говорить нельзя, не заменяй их пингами.',
    'Agree on short voice calls for attacking and backing off. If voice is unavailable, do not substitute pings.',
  ],
  [
    'ch_swap',
    'После первой смерти запиши имя текущего героя. На следующем экране выбора исключи его; текущий матч доигрывай как обычно.',
    'Write down your hero after your first death. Exclude them on the next selection screen, not during the current match.',
  ],
  [
    'ch_lane',
    'До старта назови свою линию и место отхода на ней. Не соглашайся на ротацию, которая выведет за её пределы.',
    'Identify your lane and a retreat point within it before starting. Decline rotations that would take you off it.',
  ],
  [
    'ch_zip',
    'Перед сменой линии найди участок троса на маршруте и проедь по нему. Обычное движение внутри одной линии троса не требует.',
    'Before switching lanes, find a zipline segment and ride it along the way. Movement within one lane does not require a ride.',
  ],
  [
    'ch_nobase',
    'До выхода найди безопасную точку для отхода вне базы. Не возвращайся туда добровольно; возрождение — исключение.',
    'Find a safe fallback outside base before leaving. Do not return voluntarily; respawning is the exception.',
  ],
  [
    'ch_buydeath',
    'После смерти открой подготовленный список и купи нужное. Если уже вернулся в игру, отложи покупку до следующей смерти.',
    'Shop from your prepared list after a death. If you are already back in play, save the purchase for the next death.',
  ],
  [
    'ch_friend_lane',
    'Попроси друга назвать линию до выхода и подтверди, что понял выбор. Начни именно там.',
    'Have your friend name a lane before you leave, confirm the choice, and start there.',
  ],
  [
    'street_opening',
    'Уже в первом раунде держись рядом с союзником и помоги ему закончить бой. Поздние раунды не заменяют упущенный первый.',
    'Stay with an ally in round one and help finish a fight. Later rounds cannot replace the opener.',
  ],
  [
    'street_rounds',
    'Начинай каждый раунд с пустой отметкой. После первого убийства или содействия пометь этот раунд; лишний вклад не переносится в следующий.',
    'Start each round with an empty checkbox. Mark its first kill or assist; extra contributions do not carry to the next round.',
  ],
  [
    'street_draft',
    'Веди список Weapon / Vitality / Spirit. На драфте ищи ещё не отмеченную ветку и вычёркивай её только после получения предмета.',
    'List Weapon, Vitality and Spirit. Look for an unmarked branch in each draft and cross it off only after taking its item.',
  ],
  [
    'street_active',
    'На драфте проверь, есть ли предмет с активацией. Запомни его кнопку и два номера раунда, в которых эффект сработал; дважды в одном недостаточно.',
    'Look for an active item in the draft. Remember its key and the two rounds in which the effect worked; two uses in one round are not enough.',
  ],
  [
    'street_pair',
    'После первого содействия запомни номер раунда. Для второго ищи совместную цель уже в другом раунде.',
    'Note the round of your first assist. For the second, help an ally against a target in a different round.',
  ],
  [
    'street_cover',
    'Заранее найди стену для отхода. После урона от героя спрячься и вернись живым в бой; запомни два разных раунда с полной последовательностью.',
    'Choose cover before trading. After taking hero damage, get behind it and rejoin the fight alive. Track two rounds with the full sequence.',
  ],
  [
    'street_parry',
    'Жди замаха героя на тяжёлый удар. Отмечай только успешные парирования тяжёлых атак, пока не наберёшь два.',
    'Watch for a hero’s heavy melee wind-up. Mark successful heavy parries until you have two.',
  ],
  [
    'street_objective',
    'После убийства или содействия сразу найди доступную постройку и попади по ней до конца раунда. Повтори цепочку в другом раунде.',
    'After a kill or assist, hit a reachable structure before that round ends. Repeat the sequence in another round.',
  ],
  [
    'street_survivor',
    'Отмечай победный раунд только после его завершения, если ни разу не погиб. Дожить до конца проигранного раунда недостаточно.',
    'Mark a winning round only after it ends and only if you never died. Surviving a lost round does not count.',
  ],
  [
    'street_three',
    'Внутри одного раунда складывай свои убийства и содействия. Держись с командой после первой цели: в новом раунде отсчёт начнётся заново.',
    'Add kills and assists within a single round. Stay with your team after the first target; the tally resets next round.',
  ],
  [
    'street_finish',
    'Сохрани наносящую урон способность на последнего ослабленного противника. Обычное попадание способностью перед финальным выстрелом не заменяет добивания.',
    'Save a damaging ability for the last weakened opponent. An ability hit followed by a finishing bullet is not an ability kill.',
  ],
  [
    'street_sweep',
    'Отдельно отслеживай смерти за матч и вклад в каждый победный раунд. После второго поражения героя играй от укрытия: третья смерть нарушит условие.',
    'Track match deaths separately from contributions in winning rounds. After your second death, play from cover: a third breaks the condition.',
  ],
  [
    'normal_roamer',
    'Запомни линию первого убийства или содействия. Для второй отметки договорись с напарником о бое на другой линии.',
    'Note the lane of your first kill or assist. Coordinate a fight on a different lane for the second mark.',
  ],
  [
    'normal_courier',
    'До подбора урны посмотри, куда её нести, и попроси прикрыть последний подход. Отмечай задание только после доставки.',
    'Check the destination before picking up the urn and ask for cover on the final approach. Mark it only after delivery.',
  ],
  [
    'normal_collector',
    'Запомни тип первого временного усиления. У следующего подбора сравни именно тип: то же усиление в другом месте не даст второй отметки.',
    'Note the type of your first temporary buff. Compare the next pickup by type: the same buff elsewhere does not add a second mark.',
  ],
  [
    'normal_jungle',
    'Наметь три отдельные точки на карте. В каждом лагере убей всех нейтралов и только затем отметь точку: 1/3 → 2/3 → 3/3. Повторная зачистка того же лагеря после возрождения не считается новой остановкой.',
    'Pick three separate camp locations on the map. Clear every neutral at a camp before marking it: 1/3 → 2/3 → 3/3. Clearing the same camp after it respawns is not another stop.',
  ],
  [
    'normal_experiment',
    'Сверь покупку со своим прошлым матчем. Назначь кнопку новому активному предмету и отмечай три успешных срабатывания, а не нажатия без результата.',
    'Check the item against your last match. Bind the new active and count three successful effects, not unsuccessful button presses.',
  ],
  [
    'normal_routes',
    'Отмечай линию, а не число попаданий. После урона постройке перейди на другую линию, пока в списке не будет трёх.',
    'Track the lane rather than the hit count. After damaging a structure, rotate until you have three distinct lanes.',
  ],
  [
    'normal_teamplay',
    'После каждого совместного содействия запоминай имя союзника. В следующий раз помоги тому, кого ещё нет в списке из трёх.',
    'Note the ally involved after each shared assist. Next time help someone not yet on your list of three.',
  ],
  [
    'normal_parry',
    'После парирования запомни противника и время. Помоги добить именно его в ближайшие 15 секунд; убийство другого героя не завершит цепочку.',
    'After the parry, note the opponent and time. Help finish that same hero within 15 seconds; another target does not complete the sequence.',
  ],
  [
    'ranked_calls',
    'Дождись готовности команды и один раз отметь цель перед входом. Повышай счётчик за отдельные атаки, а не за повторение пинга.',
    'Wait for your team and ping its target before engaging. Count separate attacks rather than repeated pings.',
  ],
  [
    'ranked_assist',
    'Присоединяйся к атаке союзника до добивания. Следи именно за колонкой содействий до пяти.',
    'Join an ally’s attack before the finish. Watch the assists column until it reaches five.',
  ],
  [
    'ranked_denies',
    'Оставь патроны на вражескую сферу и проверяй число denies. Союзные сферы в эту десятку не входят.',
    'Save ammunition for the enemy orb and track denies. Friendly orbs do not count toward these ten.',
  ],
  [
    'ranked_objective',
    'При победе в драке запомни время +45 секунд и сразу переходи к доступной постройке. Для второй отметки нужна другая выигранная драка.',
    'At a fight win, note a deadline 45 seconds ahead and head for a reachable structure. Use a different won fight for the second mark.',
  ],
  [
    'ranked_item',
    'Сначала назови угрозу, затем проверь в описании предмета, какой эффект ей отвечает. Считай только три реальных срабатывания этого эффекта.',
    'Name the threat first and check which listed item effect answers it. Count three actual triggers of that effect.',
  ],
  [
    'ranked_defend',
    'Встань рядом со своей постройкой и зачисти волну до конца. Отмечай по одному разу на волну, пока постройка ещё стоит.',
    'Stay near your structure and finish the wave. Count each wave once while the structure still stands.',
  ],
  [
    'ranked_together',
    'До сноса каждой постройки проверь, что союзник рядом. Запомни две уничтоженные постройки, а не два захода к одной.',
    'Check that an ally is nearby during each takedown. Count two destroyed structures, not two pushes against one.',
  ],
  [
    'ranked_urn',
    'Пусть урну несёт союзник. Дойди рядом с ним до самой доставки и останься в живых, вместо того чтобы убегать вперёд.',
    'Let your ally carry the urn. Stay close through the delivery and survive instead of scouting too far ahead.',
  ],
  [
    'ranked_parry',
    'После успешного парирования тяжёлой атаки приготовься отойти. Отмечай парирование после боя, только если ты его пережил.',
    'After a successful heavy parry, prepare to disengage. Mark it only once you have survived the fight.',
  ],
  [
    'ranked_pressure',
    'После первой снесённой постройки запомни линию. Следующую помоги уничтожить на другой: урона без сноса недостаточно.',
    'Remember the lane of the first takedown. Help destroy the next structure on a different lane; damage alone is not enough.',
  ],
  [
    'ranked_impact',
    'После боя складывай убийства и содействия. Любая комбинация подходит: например, 6 убийств + 14 содействий дают 20.',
    'Add kills and assists after fights. Any split works: for example, 6 kills plus 14 assists reaches 20.',
  ],
  [
    'ranked_win',
    'Следи за тремя отметками отдельно: победа, десять содействий и два сноса с твоим участием. При выполненных содействиях помогай волне давить постройки.',
    'Track three goals separately: win, ten assists and two structure takedowns you helped secure. Once assists are covered, help waves push structures.',
  ],
  [
    'normal_first_assist',
    'Выбери противника, которого уже атакует напарник, и помоги до его гибели. Проверь первую отметку в колонке содействий.',
    'Help against a target your teammate is already attacking before it falls. Check for the first assist on the scoreboard.',
  ],
  [
    'normal_first_camp',
    'Выбери небольшой лагерь рядом с линией и зачисти его целиком. Перед уходом проверь, не остался ли нейтрал за укрытием.',
    'Choose a small camp near lane and clear it fully. Check behind cover for a surviving neutral before leaving.',
  ],
  [
    'normal_tool',
    'У покупки проверь наличие активации и её условия. Выбери подходящую цель или момент, чтобы эффект действительно сработал.',
    'Check the item for an activation and its requirements. Choose a suitable target or moment so the effect actually triggers.',
  ],
  [
    'street_participate',
    'Помоги союзнику закончить один бой в любом раунде. Для этого задания уже достаточно одного убийства или одного содействия.',
    'Help a teammate finish a fight in any round. A single kill or assist is enough for this objective.',
  ],
  [
    'street_chip',
    'Подойди с волной и нанеси хотя бы одно попадание именно по постройке. Не оставайся ради последнего удара.',
    'Approach with a wave and land a hit on the structure itself. You need not stay for the last hit.',
  ],
  [
    'street_cover_once',
    'До размена выбери ближайшее укрытие. После урона от героя отойди за него живым: для этого условия возвращаться в бой не требуется.',
    'Pick cover before trading. After taking hero damage, reach it alive; this objective does not require re-engaging.',
  ],
  [
    'ranked_wave',
    'У союзной постройки помоги убрать всю волну. Проверь, не обошёл ли последний солдат укрытие, прежде чем уходить.',
    'Help clear the whole wave at your structure. Check for a final trooper behind cover before leaving.',
  ],
  [
    'ranked_first_assist',
    'После первой помощи быстро выбери следующую общую цель и отметь её пингом. Пинг до содействия не завершает последовательность.',
    'After the assist, choose the team’s next target and ping it. A ping before the assist does not complete the sequence.',
  ],
  [
    'street_kill_streak',
    'После первого убийства не рискуй немедленным вторым разменом. Второе добивание нужно сделать до своей следующей смерти.',
    'After the first kill, avoid an immediate risky trade. Secure the second before your next death.',
  ],
  [
    'street_ult',
    'Когда ультимейт доступен, выбери безопасный момент для его применения. Здесь требуется сам факт применения, а не убийство.',
    'Once the ultimate is available, find a safe opportunity to cast it. This objective requires a cast, not a kill.',
  ],
  [
    'street_heavy_hit',
    'Подойди сбоку к отвлечённому герою и подготовь тяжёлый удар. Лёгкая атака или попадание по солдату не подойдут.',
    'Approach a distracted hero from the side and wind up a heavy melee. A light hit or a hit on a trooper does not qualify.',
  ],
  [
    'street_guardian_finish',
    'Следи за остатком здоровья Guardian и оставь патроны на последний удар. Обычная помощь при сносе здесь не засчитывается.',
    'Watch the Guardian’s remaining health and reserve ammo for the last hit. Helping with damage alone does not qualify.',
  ],
  [
    'street_first_round_win',
    'В первом раунде выберите общую цель и перегруппируйтесь после размена. Нужна победа команды именно в открывающем раунде.',
    'Agree on a target in round one and regroup after trading. Your team needs to win the opening round specifically.',
  ],
  [
    'street_first_round_survive',
    'В первом раунде держи путь к укрытию открытым и не преследуй цель на низком здоровье. Важна твоя жизнь до конца раунда.',
    'Keep a path to cover in round one and avoid chasing while low. Stay alive through the end of that round.',
  ],
  [
    'street_low_hp_kill',
    'Перед добиванием проверь свою полоску: порог относится к твоему здоровью, не к здоровью цели. Ищи возможность из укрытия.',
    'Check your own health bar before the finish: the threshold is yours, not the target’s. Look for an opening from cover.',
  ],
  [
    'street_hero_damage',
    'Выгоднее повторять безопасные размены по героям, чем рисковать ради добивания. Урон солдатам и постройкам не входит в 2 000.',
    'Take repeatable safe trades against heroes rather than risking everything for a kill. Trooper and structure damage do not count toward 2,000.',
  ],
  [
    'normal_teleporter',
    'Перед входом проверь выход и пройди через телепорт. Проезд по тросу — другой способ перемещения.',
    'Check the exit and travel through the teleporter. A zipline ride is a different form of travel.',
  ],
  [
    'normal_urn_pickup',
    'Найди урну и проверь, что сам стал носителем. Здесь достаточно подбора; сопровождение союзника его не заменяет.',
    'Find the urn and check that you became its carrier. Pickup is enough here; escorting an ally is not a substitute.',
  ],
  [
    'normal_zip_ride',
    'Зацепись за трос и проедь участок до безопасного схода. Менять линию целиком для этого условия не нужно.',
    'Grab a zipline and ride a section to a safe dismount. You do not need to change lanes.',
  ],
  [
    'normal_respawn_strike',
    'В момент возрождения посмотри на часы и прибавь 30 секунд. Присоединись к ближайшему доступному бою до этого времени.',
    'At respawn, add 30 seconds to the game clock. Join a reachable fight before that deadline.',
  ],
  [
    'map_early_impact',
    'Сразу на линии выбери с союзником общую цель. Проверь часы: убийство или содействие нужно получить до конца пятой минуты.',
    'Choose a target with your laner early. Check the clock: the kill or assist must come within the first five minutes.',
  ],
  [
    'map_survive_10',
    'До отметки 10:00 избегай обмена жизнями даже при выгодном убийстве. При низком здоровье отойди раньше обычного.',
    'Before 10:00, avoid trading lives even for a favorable kill. Back off earlier than usual when low.',
  ],
  [
    'map_all_lanes',
    'Отмечай каждую посещённую линию по названию. Повторный заход на уже отмеченную не заменяет посещения третьей.',
    'Track visited lanes by name. Revisiting one already marked does not replace the third lane.',
  ],
  [
    'map_ability_hit',
    'Выбери способность, попадания которой легко увидеть. Считай подтверждённые попадания по героям, а не применения или попадания по волне.',
    'Choose an ability whose hits are easy to see. Count confirmed hero hits, not casts or hits on a wave.',
  ],
  [
    'ranked_first_blood',
    'До первого убийства в матче сосредоточься с союзником на одной цели. Твоё первое личное убийство позже матча уже не подходит.',
    'Focus one target with an ally before any hero has died. Your first personal kill later in the match is not first blood.',
  ],
  [
    'ranked_revenge',
    'После смерти запомни имя своего убийцы. Ищи безопасную возможность самому добить именно его, а не любого из участников боя.',
    'Note your killer’s name after dying. Look for a safe chance to finish that specific hero yourself.',
  ],
  [
    'team_ult_chain',
    'Назовите одну цель и договоритесь о коротком отсчёте. Подтвердите два попадания в пределах трёх секунд и начните новую отметку для второй пары.',
    'Name one target and count down together. Confirm both hits within three seconds, then track a second pair separately.',
  ],
  [
    'team_trade_kill',
    'Попроси друга сразу назвать убийцу. Отсчитай 15 секунд с его смерти и добей именно названного героя.',
    'Have your friend immediately call their killer. Count 15 seconds from the death and finish that specific hero.',
  ],
  [
    'team_save_ally',
    'Пусть друг назовёт нападающего. Нанеси ему урон, затем отойдите вдвоём; отметку ставьте после боя, когда оба живы.',
    'Have your friend call the attacker. Damage that hero, then withdraw together. Mark the fight once both of you survive.',
  ],
  [
    'team_first_structure',
    'До первого сноса соберитесь у одной вражеской постройки и подтвердите, что каждый попал по ней до разрушения.',
    'Meet at one enemy structure before the first takedown and confirm that each of you hit it before it fell.',
  ],
  [
    'team_quiet_start',
    'До 10:00 проверяйте здоровье друг друга перед каждым разменом. Если одному пора отходить, не оставляйте его одного.',
    'Until 10:00, check each other’s health before trading. If one needs to back off, avoid leaving them isolated.',
  ],
  [
    'team_clean_fight',
    'После выигранного боя проверьте две вещи: хотя бы один враг погиб, а вы с другом оба живы. Запишите два отдельных боя.',
    'After a won fight, check that at least one opponent died and both partners survived. Record two distinct fights.',
  ],
  [
    'team_even_contribution',
    'Проверяйте сумму убийств и содействий у каждого отдельно. Если одному не хватает вклада, вместе выберите следующую цель для его участия.',
    'Check kills plus assists for each player separately. If one partner is short, pick the next target together so they can contribute.',
  ],
  [
    'team_two_fronts',
    'Разойдитесь на разные линии и назовите свои постройки. По общему отсчёту нанесите урон одновременно; затем согласуйте вторую попытку.',
    'Split into different lanes and call your structures. Hit them on the same count, then coordinate a second attempt.',
  ],
  [
    'bebop_hook',
    'После каждого успешного Hook запомни имя героя. Для следующей отметки смени цель, даже если того же противника снова легко зацепить.',
    'Note the hero’s name after each successful Hook. Switch targets for the next mark even if the first opponent is easy to hook again.',
  ],
  [
    'haze_sleep_kill',
    'Выбери уже ослабленного героя и предупреди союзников о Дротике сна. Не трать попытку на цель, которую случайный выстрел разбудит до добивания.',
    'Pick an already weakened hero and call your Sleep Dagger. Avoid a target that stray fire would wake before the finishing hit.',
  ],
  [
    'infernus_ignite',
    'После поджога отметь имя противника. Переключись на ещё не отмеченного героя: повторный поджог той же цели не продвигает счёт.',
    'Record the opponent’s name after an ignition. Switch to an unmarked hero; reigniting the same target adds no progress.',
  ],
  [
    'lash_death_slam',
    'Найди двух противников рядом перед Death Slam. Считай только тех, по кому попало одно применение, не складывай разные прыжки.',
    'Find two opponents close together before Death Slam. Count targets hit by that single cast, not separate jumps.',
  ],
  [
    'seven_storm_cloud',
    'Выбери место, где вместе находятся три героя. Отмечай фактический урон каждому в течение одного Storm Cloud, а не просто вход в зону.',
    'Choose a spot with three heroes together. Check that each took damage during the same Storm Cloud, rather than just entering its area.',
  ],
  [
    'shiv_killing_blow',
    'Следи за здоровьем ослабленной цели и оставь Killing Blow на добивание. Запиши два убийства самой ультой, а не попадания без добивания.',
    'Watch a weakened target’s health and save Killing Blow for the finish. Track two kills by the ultimate itself, not nonlethal hits.',
  ],
  [
    'vindicta_assassinate',
    'Сначала найди линию видимости не короче 40 метров. Не сближайся перед финальным выстрелом Assassinate.',
    'First find a sightline at least 40 metres long. Do not close the gap before the finishing Assassinate shot.',
  ],
  [
    'abrams_wall_pin',
    'Перед Shoulder Charge встань так, чтобы стена была прямо за целью. Рывок вдоль стены не направит героя в неё.',
    'Line up Shoulder Charge with a wall directly behind the target. Charging parallel to a wall will not push the hero into it.',
  ],
  [
    'street_reload',
    'До выхода выбери стену для отхода. Скройся за ней, закончи перезарядку и только затем снова открой линию огня.',
    'Choose a fallback wall before peeking. Get behind it, finish reloading and only then expose yourself again.',
  ],
  [
    'street_ping',
    'Найди видимого героя во время раунда и поставь пинг прямо на нём. Указание пустого места не заменяет отметки цели.',
    'Find a visible hero during the round and ping the hero directly. An empty location is not a target ping.',
  ],
  [
    'street_draft_read',
    'На драфте прочти описание первого варианта, затем второго. Выбери только после сравнения эффектов, а не по одной иконке.',
    'Read the first offer’s description, then the second. Choose after comparing effects, not by icon alone.',
  ],
  [
    'street_melee',
    'Подойди к вражескому солдату и нажми ближнюю атаку коротко, без подготовки тяжёлого удара.',
    'Approach an enemy trooper and tap melee without winding up a heavy hit.',
  ],
  [
    'street_follow',
    'Следи, по какому герою только что попал союзник. Переведи огонь на ту же цель до окончания этого боя.',
    'Watch which hero your ally just hit. Switch your fire to that same target before the fight ends.',
  ],
  [
    'ranked_signal_back',
    'После размена, начиная отход с линии, поставь пинг отступления. Нужен сигнал о твоём фактическом отходе, не о будущем плане.',
    'Use the retreat ping as you start leaving lane after the trade. Signal the actual withdrawal rather than a future plan.',
  ],
  [
    'ranked_rejoin',
    'Перед посещением магазина запомни, на какой линии напарник. После магазина вернись к нему, а не на другую линию.',
    'Note your ally’s lane before visiting the shop. Rejoin them there after shopping rather than rotating elsewhere.',
  ],
  [
    'ranked_secure',
    'Оставь патрон для своей сферы и подстрели её до соперника. Вражеская сфера — это deny, другое условие.',
    'Save one shot for the friendly orb and secure it before the opponent. Shooting an enemy orb is a deny, a different objective.',
  ],
  [
    'ranked_chip',
    'Дождись подхода своих солдат к постройке. Попади по постройке, пока они ещё рядом; одинокий выстрел до волны не подходит.',
    'Wait for friendly troopers to reach the structure. Hit it while they are nearby; a lone shot before the wave is not enough.',
  ],
  [
    'ranked_scout',
    'До первой оплаты открой список покупок соперника на линии и посмотри хотя бы один его слот. Только затем возвращайся к своей покупке.',
    'Before paying for your first item, inspect your lane opponent’s inventory. Only then return to your own purchase.',
  ],
];
for (const slot of [1, 2, 3])
  tips.push([
    `ab_no${slot}`,
    `До выхода определи, какая способность стоит в слоте ${slot}. В привычных комбо пропускай именно эту кнопку, даже после её улучшения.`,
    `Identify the ability in slot ${slot} before leaving. Skip that button in your usual combos, even after upgrading it.`,
  ]);
for (const [id, branch] of [
  ['weapon', 'Weapon'],
  ['vit', 'Vitality'],
  ['spirit', 'Spirit'],
])
  tips.push([
    `it_no_${id}`,
    `До оплаты проверяй ветку самого предмета. Если указан ${branch}, выбери замену из другой ветки, в том числе при улучшении.`,
    `Check the item's own branch before paying. If it is ${branch}, choose another branch instead, including on upgrades.`,
  ]);
export const challengeTips = new Map(tips.map(([id, ru, en]) => [id, { ru, en }]));

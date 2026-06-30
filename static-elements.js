function loadMeta(doc) {
  let html = /* html */ `
    <link href="./style.css" rel="stylesheet" />
    <link href="./favicon.png" rel="icon" type="image/x-icon" />
    <title>flowery</title>
    <meta content="flowery voiceline dump" name="flowery" />
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  `;
  document.getElementById(doc).innerHTML = html;
}

function loadFloweryTable(doc) {
  
  function getFloweryEntry(fileName, isEnglish) {
    let FLOWERY_DIR;
    if (isEnglish) {
      FLOWERY_DIR = './audio/en/'
    } else {
      FLOWERY_DIR = './audio/ja/'
    }
    
    return `<tr>
      <th>${fileName.replaceAll("snd_flowery_voiceclip_", "").replaceAll(".wav", "")}</th>
      <th><audio src="${FLOWERY_DIR}${fileName}" controls></audio></th>
      <th><a href="${FLOWERY_DIR}${fileName}">download</a></th>
    </tr>\n`
  }

  let html = `
    <h1>english</h1>
    <table>
      <tr>
        <th>line</th>
        <th>audio</th>
        <th>download</th>
      </tr>\n`;

  const floweryEN = [
    'snd_flowery_voiceclip_all_according_to_all_according_to_plant.wav', 
    'snd_flowery_voiceclip_blingo_blizzard.wav', 
    'snd_flowery_voiceclip_calling_for_help.wav', 
    'snd_flowery_voiceclip_dont_you_like_serving_humans.wav', 
    'snd_flowery_voiceclip_flowers_blooms_in_your_heart.wav', 
    'snd_flowery_voiceclip_flowery.wav', 
    'snd_flowery_voiceclip_flowery2.wav', 
    'snd_flowery_voiceclip_forget_it.wav', 
    'snd_flowery_voiceclip_get_a_chance_1.wav', 
    'snd_flowery_voiceclip_get_a_chance_2.wav', 
    'snd_flowery_voiceclip_give_to_you.wav', 
    'snd_flowery_voiceclip_glue.wav', 
    'snd_flowery_voiceclip_go_home.wav', 
    'snd_flowery_voiceclip_goodbye.wav', 
    'snd_flowery_voiceclip_great_style.wav', 
    'snd_flowery_voiceclip_grown_like_a_turnip.wav', 
    'snd_flowery_voiceclip_hah.wav', 
    'snd_flowery_voiceclip_heh_it_s_my_jarona.wav', 
    'snd_flowery_voiceclip_hereicome.wav', 
    'snd_flowery_voiceclip_hereicomesanfrandisc.wav', 
    'snd_flowery_voiceclip_hereicomesanfrandisco_strong.wav', 
    'snd_flowery_voiceclip_hereicomesanfrandisco_weak.wav', 
    'snd_flowery_voiceclip_hey.wav', 
    'snd_flowery_voiceclip_hey_boys.wav', 
    'snd_flowery_voiceclip_hey_raly.wav', 
    'snd_flowery_voiceclip_heyguys.wav', 
    'snd_flowery_voiceclip_heyguysithinkifoundaglue.wav', 
    'snd_flowery_voiceclip_heytherelittleguy.wav', 
    'snd_flowery_voiceclip_hoo.wav', 
    'snd_flowery_voiceclip_huh.wav', 
    'snd_flowery_voiceclip_huhillshowyou.wav', 
    'snd_flowery_voiceclip_im_falling.wav', 
    'snd_flowery_voiceclip_im_only_trying_to_help_you.wav', 
    'snd_flowery_voiceclip_imsorryonceagainikeptaladyinwaiting.wav', 
    'snd_flowery_voiceclip_it.wav', 
    'snd_flowery_voiceclip_its_all_in_a_name.wav', 
    'snd_flowery_voiceclip_its_all_yours.wav', 
    'snd_flowery_voiceclip_its_so_human.wav', 
    'snd_flowery_voiceclip_itsme.wav', 
    'snd_flowery_voiceclip_itsmeflowery.wav', 
    'snd_flowery_voiceclip_jarona1.wav', 
    'snd_flowery_voiceclip_jarona2.wav', 
    'snd_flowery_voiceclip_jarona3.wav', 
    'snd_flowery_voiceclip_jarona4.wav', 
    'snd_flowery_voiceclip_kris.wav', 
    'snd_flowery_voiceclip_last_jarona.wav', 
    'snd_flowery_voiceclip_leaf_it_to_me.wav', 
    'snd_flowery_voiceclip_lend_me_your_power.wav', 
    'snd_flowery_voiceclip_minipeppers.wav', 
    'snd_flowery_voiceclip_mostlys.wav', 
    'snd_flowery_voiceclip_my_favorite_two.wav', 
    'snd_flowery_voiceclip_my_human.wav', 
    'snd_flowery_voiceclip_my_king.wav', 
    'snd_flowery_voiceclip_mysterious_wind.wav', 
    'snd_flowery_voiceclip_no_way_its_your_children.wav', 
    'snd_flowery_voiceclip_nonono.wav', 
    'snd_flowery_voiceclip_omega_flowery.wav', 
    'snd_flowery_voiceclip_powering_up.wav', 
    'snd_flowery_voiceclip_prism_blow.wav', 
    'snd_flowery_voiceclip_sanfran.wav', 
    'snd_flowery_voiceclip_say_that_again.wav', 
    'snd_flowery_voiceclip_smile_again.wav', 
    'snd_flowery_voiceclip_sorryaboutthatguys.wav', 
    'snd_flowery_voiceclip_sorryaboutthatlittleguy.wav', 
    'snd_flowery_voiceclip_sorryabouttheguy.wav', 
    'snd_flowery_voiceclip_sorrytokeepaladyinwaiting.wav', 
    'snd_flowery_voiceclip_sorrytokeepyouladies.wav', 
    'snd_flowery_voiceclip_sorrytokeepyouwaiting1.wav', 
    'snd_flowery_voiceclip_sorrytokeepyouwaiting2.wav', 
    'snd_flowery_voiceclip_spiral_dance.wav', 
    'snd_flowery_voiceclip_stingus.wav', 
    'snd_flowery_voiceclip_suckle_it_up.wav', 
    'snd_flowery_voiceclip_susie.wav', 
    'snd_flowery_voiceclip_take_that.wav', 
    'snd_flowery_voiceclip_thats_my_dreams.wav', 
    'snd_flowery_voiceclip_thatsgreat.wav', 
    'snd_flowery_voiceclip_the_boys.wav', 
    'snd_flowery_voiceclip_the_diner.wav', 
    'snd_flowery_voiceclip_theyre_eating_my_flesh.wav', 
    'snd_flowery_voiceclip_thisguysyourbestfriend.wav', 
    'snd_flowery_voiceclip_try_my_flavor.wav', 
    'snd_flowery_voiceclip_what_a_predictable_creature.wav', 
    'snd_flowery_voiceclip_with_your_powers_combined.wav', 
    'snd_flowery_voiceclip_wow.wav', 
    'snd_flowery_voiceclip_yes.wav', 
    'snd_flowery_voiceclip_yoroshiku.wav', 
    'snd_flowery_voiceclip_your_dad.wav', 
    'snd_flowery_voiceclip_yourdadsmybestfriend.wav', 
    'snd_flowery_voiceclip_youre_a_hero.wav', 
    'snd_forthefans.wav', 
    'snd_ja_kidding.wav', 
    'snd_jarona_orange1.wav', 
    'snd_jarona_orange2.wav', 
  ];
  const floweryJA = [
    'snd_flowery_voiceclip_chou_exciting_ja.wav', 
    'snd_flowery_voiceclip_dont_you_like_serving_humans_ja.wav', 
    'snd_flowery_voiceclip_flowers_blooms_in_your_heart_ja.wav', 
    'snd_flowery_voiceclip_flowery2_ja.wav', 
    'snd_flowery_voiceclip_forget_it_ja.wav', 
    'snd_flowery_voiceclip_get_a_chance_1_ja.wav', 
    'snd_flowery_voiceclip_give_to_you_ja.wav', 
    'snd_flowery_voiceclip_glue_ja.wav', 
    'snd_flowery_voiceclip_go_home_ja.wav', 
    'snd_flowery_voiceclip_great_style_ja.wav', 
    'snd_flowery_voiceclip_grown_like_a_turnip_ja.wav', 
    'snd_flowery_voiceclip_heh_it_s_my_jarona_ja.wav', 
    'snd_flowery_voiceclip_hereicomesanfrandisc_ja.wav', 
    'snd_flowery_voiceclip_hereicomesanfrandisco_strong_ja.wav', 
    'snd_flowery_voiceclip_hey_boys_ja.wav', 
    'snd_flowery_voiceclip_hey_raly_ja.wav', 
    'snd_flowery_voiceclip_heyguys_ja.wav', 
    'snd_flowery_voiceclip_heyguysithinkifoundaglue_ja.wav', 
    'snd_flowery_voiceclip_heytherelittleguy_ja.wav', 
    'snd_flowery_voiceclip_im_falling_ja.wav', 
    'snd_flowery_voiceclip_im_falling_vending_ja.wav', 
    'snd_flowery_voiceclip_im_only_trying_to_help_you_ja.wav', 
    'snd_flowery_voiceclip_imsorryonceagainikeptaladyinwaiting_ja.wav', 
    'snd_flowery_voiceclip_its_all_in_a_name_ja.wav', 
    'snd_flowery_voiceclip_its_all_yours_ja.wav', 
    'snd_flowery_voiceclip_its_so_human_ja.wav', 
    'snd_flowery_voiceclip_itsme_ja.wav', 
    'snd_flowery_voiceclip_itsmeflowery_ja.wav', 
    'snd_flowery_voiceclip_itsmyjarona_ja.wav', 
    'snd_flowery_voiceclip_jarona1_ja.wav', 
    'snd_flowery_voiceclip_jarona2_ja.wav', 
    'snd_flowery_voiceclip_jarona3_ja.wav', 
    'snd_flowery_voiceclip_jarona4_ja.wav', 
    'snd_flowery_voiceclip_kris_ja.wav', 
    'snd_flowery_voiceclip_last_jarona_ja.wav', 
    'snd_flowery_voiceclip_leaf_it_to_me_ja.wav', 
    'snd_flowery_voiceclip_lend_me_your_power_ja.wav', 
    'snd_flowery_voiceclip_minipeppers_ja.wav', 
    'snd_flowery_voiceclip_mostlys_ja.wav', 
    'snd_flowery_voiceclip_my_favorite_two_ja.wav', 
    'snd_flowery_voiceclip_my_human_ja.wav', 
    'snd_flowery_voiceclip_my_king_ja.wav', 
    'snd_flowery_voiceclip_my_king_ja_alt.wav', 
    'snd_flowery_voiceclip_mysterious_wind_ja.wav', 
    'snd_flowery_voiceclip_no_way_its_your_children_ja.wav', 
    'snd_flowery_voiceclip_omega_flowery_ja.wav', 
    'snd_flowery_voiceclip_prism_blow_ja.wav', 
    'snd_flowery_voiceclip_say_that_again_ja.wav', 
    'snd_flowery_voiceclip_smile_again_ja.wav', 
    'snd_flowery_voiceclip_sorryaboutthatguys_ja.wav', 
    'snd_flowery_voiceclip_sorryaboutthatlittleguy_ja.wav', 
    'snd_flowery_voiceclip_sorryabouttheguy_ja.wav', 
    'snd_flowery_voiceclip_sorryabouttheguys_ja.wav', 
    'snd_flowery_voiceclip_sorrytokeepaladyinwaiting_ja.wav', 
    'snd_flowery_voiceclip_sorrytokeepyouladies_ja.wav', 
    'snd_flowery_voiceclip_sorrytokeepyouwaiting1_ja.wav', 
    'snd_flowery_voiceclip_sorrytokeepyouwaiting2_ja.wav', 
    'snd_flowery_voiceclip_sorrytokeepyouwaiting3_ja.wav', 
    'snd_flowery_voiceclip_stingus_ja.wav', 
    'snd_flowery_voiceclip_suckle_it_up_ja.wav', 
    'snd_flowery_voiceclip_susie_ja.wav', 
    'snd_flowery_voiceclip_take_that_ja.wav', 
    'snd_flowery_voiceclip_thats_my_dreams_ja.wav', 
    'snd_flowery_voiceclip_thats_my_dreams_ja_alt.wav', 
    'snd_flowery_voiceclip_thatsgreat_ja.wav', 
    'snd_flowery_voiceclip_the_boys_ja.wav', 
    'snd_flowery_voiceclip_the_diner_ja.wav', 
    'snd_flowery_voiceclip_theyre_eating_my_flesh_ja.wav', 
    'snd_flowery_voiceclip_thisguysyourbestfriend_ja.wav', 
    'snd_flowery_voiceclip_try_my_flavor_ja.wav', 
    'snd_flowery_voiceclip_what_a_predictable_creature_ja.wav', 
    'snd_flowery_voiceclip_with_your_powers_combined_ja.wav', 
    'snd_flowery_voiceclip_wow_ja.wav', 
    'snd_flowery_voiceclip_yes_ja.wav', 
    'snd_flowery_voiceclip_your_dad_ja.wav', 
    'snd_flowery_voiceclip_yourdadsmybestfriend2_ja.wav', 
    'snd_flowery_voiceclip_yourdadsmybestfriend_ja.wav', 
    'snd_flowery_voiceclip_youre_a_hero_ja.wav', 
    'snd_forthefans_ja.wav', 
    'snd_ja_kidding_ja.wav', 
    'snd_jarona_orange1_ja.wav', 
  ];

  for(let i = 0; i < floweryEN.length; i++) {
    html += getFloweryEntry(floweryEN[i], true);
  }

  html += `</table>
  <h1>japanese</h1>
  <table>
    <tr>
      <th>line</th>
        <th>audio</th>
        <th>download</th>
      </tr>\n`;

  for(let i = 0; i < floweryJA.length; i++) {
    html += getFloweryEntry(floweryJA[i], false);
  }

  html += '</table>'
  document.getElementById(doc).innerHTML = html;
}

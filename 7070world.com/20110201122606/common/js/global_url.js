/*
********* 인자설명 *****************
첫번째 인자 : 링크시킬 URL
두번째 인자 : 페이지타이틀
세번재 인자 : 링크시킬 타겟

예)

1.) 링크를 새창 또는 사이즈 잡아서 띄울떄 - new Array("javascript:newOpen('http://www.naver.com','','400','400','0','0','0','0','0','CENTER','');","타이틀","_self");

2.) 타겟을 잡을때 - new Array("링크주소","사업설명","프레임아이디");
_self	-> 본창
_blank	-> 새창
_new	-> 새창
프레임아이디	-> 아이프레임 또는 프레임 구조일시 프레임 아이디

********* 인자설명 *****************
*/

// 홈 //
u0 = new Array("/","Home");

// 메인로그인버튼 //
u00 = new Array("javascript:CheckForm()","Home");

u001 = new Array("/member/price_info.php","유료회원전환","_self"); // 유료회원전환

//u11 = new Array("javascript:newOpen('/admission/qna_pop.asp','','600','500','0','0','0','0','0','CENTER','');","입학상담 Q&A","_self");	// 새창띄우기
//u1 = new Array("javascript:window.open('http://www.naver.com');","사업설명","_self");	// 새창띄우기

// 프로토 //
u1 = new Array("/proto/proto_1.php","프로토","_self"); // 프로토

u1_1 = new Array("/proto/proto_1.php","승부식","_self"); // 승부식
u1_1_1 = new Array("/proto/proto_1.php","회차별 조합분석","_self"); // 회차별 조합분석
u1_1_1_1 = new Array("javascript:newOpen('/bbs/dvd_pop.php','','735','570','0','0','0','0','0','CENTER','');","회차별 조합분석","_self"); // 동영상팝업
u1_1_2 = new Array("/proto/proto_1_2.php","경기분석","_self"); // 경기분석
u1_1_3 = new Array("/proto/proto_1_3.php","전적보기","_self"); // 전적보기
u1_1_4 = new Array("/proto/proto_1_4.php","팀명","_self"); // 팀명


u1_2 = new Array("/proto/proto_2.php?ing=Y","기록식","_self"); // 기록식
u1_2_1 = new Array("/proto/proto_2.php?ing=Y","진행중회차","_self"); // 기록식/진행중회차
u1_2_1_1 =  new Array("javascript:newOpen('/bbs/dvd_pop.php','','735','570','0','0','0','0','0','CENTER','');","회차별 조합분석","_self"); // 동영상팝업
u1_2_2 = new Array("/proto/proto_2_2.php","기록식","_self"); // 기록식/진행중회차
u1_2_3 = new Array("/proto/proto_2_3.php","기록식","_self"); // 기록식/진행중회차
u1_2_4 = new Array("/proto/proto_2_4.php","기록식","_self"); // 기록식/진행중회차

u1_2_2 = new Array("/proto/proto_2.php?ing=E","종료된회차","_self"); // 기록식/종료된회차

// 축구 //
u2 = new Array("/soccer/soccer_1.php","축구토토","_self"); // 축구토토

u2_1 = new Array("/soccer/soccer_1.php","승무패","_self"); // 승무패

u2_2 = new Array("/soccer/soccer_2.php?ing=Y","스페셜","_self"); // 스페셜
u2_2_1 = new Array("/soccer/soccer_2.php?ing=Y","진행중회차","_self"); // 진행중회차
u2_2_2 = new Array("/soccer/soccer_2.php?ing=E","종료된회차","_self"); // 종료된회차

u2_3 = new Array("/soccer/soccer_3.php?ing=Y","매치","_self"); // 매치
u2_3_1 = new Array("/soccer/soccer_3.php?ing=Y","진행중회차","_self"); // 진행중회차
u2_3_2 = new Array("/soccer/soccer_3.php?ing=E","종료된회차","_self"); // 종료된회차

// 야구 //
u3 = new Array("/baseball/baseball_1.php","야구토토","_self"); // 야구토토

u3_1 = new Array("/baseball/baseball_1.php","승1패","_self"); // 승1패

u3_2 = new Array("/baseball/baseball_2.php?ing=Y","스페셜","_self"); // 스페셜
u3_2_1 = new Array("/baseball/baseball_2.php?ing=Y","진행중회차","_self"); // 진행중회차
u3_2_2 = new Array("/baseball/baseball_2.php?ing=E","종료된회차","_self"); // 종료된회차

u3_3 = new Array("/baseball/baseball_3.php?ing=Y","매치","_self"); // 매치
u3_3_1 = new Array("/baseball/baseball_3.php?ing=Y","진행중회차","_self"); // 진행중회차
u3_3_2 = new Array("/baseball/baseball_3.php?ing=E","종료된회차","_self"); // 종료된회차

u3_4 = new Array("/baseball/baseball_4.php?ing=Y","랭킹","_self"); // 랭킹
u3_4_1 = new Array("/baseball/baseball_4.php?ing=Y","진행중회차","_self"); // 진행중회차
u3_4_2 = new Array("/baseball/baseball_4.php?ing=E","종료된회차","_self"); // 종료된회차

// 농구 //
u4 = new Array("/basketball/basketball_1.php","농구토토","_self"); // 농구토토

u4_1 = new Array("/basketball/basketball_1.php","승5패","_self"); // 승5패

u4_2 = new Array("/basketball/basketball_2.php?ing=Y","스페셜","_self"); // 스페셜
u4_2_1 = new Array("/basketball/basketball_2.php?ing=Y","진행중회차","_self"); // 진행중회차
u4_2_2 = new Array("/basketball/basketball_2.php?ing=E","종료된회차","_self"); // 종료된회차

u4_3 = new Array("/basketball/basketball_3.php?ing=Y","매치","_self"); // 매치
u4_3_1 = new Array("/basketball/basketball_3.php?ing=Y","진행중회차","_self"); // 진행중회차
u4_3_2 = new Array("/basketball/basketball_3.php?ing=E","종료된회차","_self"); // 종료된회차

u4_4 = new Array("/basketball/basketball_4.php?ing=Y","W매치","_self"); // W매치
u4_4_1 = new Array("/basketball/basketball_4.php?ing=Y","진행중회차","_self"); // 진행중회차
u4_4_2 = new Array("/basketball/basketball_4.php?ing=E","종료된회차","_self"); // 종료된회차

// 배구 //
u5 = new Array("/volleyball/volleyball_1.php","배구토토","_self"); // 배구토토

u5_1 = new Array("/volleyball/volleyball_1.php?ing=Y","스페셜","_self"); // 스페셜
u5_1_1 = new Array("/volleyball/volleyball_1.php?ing=Y","진행중회차","_self"); // 진행중회차
u5_1_2 = new Array("/volleyball/volleyball_1.php?ing=E","종료된회차","_self"); // 종료된회차

u5_2 = new Array("/volleyball/volleyball_2.php?ing=Y","매치","_self"); // 매치
u5_2_1 = new Array("/volleyball/volleyball_2.php?ing=Y","진행중회차","_self"); // 진행중회차
u5_2_2 = new Array("/volleyball/volleyball_2.php?ing=E","종료된회차","_self"); // 종료된회차

// 골프 //
u6 = new Array("/golf/golf_1.php","골프토토","_self"); // 골프토토

u6_1 = new Array("/golf/golf_1.php?ing=Y","승무패","_self"); // 승무패
u6_1_1 = new Array("/golf/golf_1.php?ing=Y","진행중회차","_self"); // 진행중회차
u6_1_2 = new Array("/golf/golf_1.php?ing=E","종료된회차","_self"); // 종료된회차

u6_2 = new Array("/golf/golf_2.php?ing=Y","스페셜","_self"); // 스페셜

u6_2_1 = new Array("/golf/golf_2.php?ing=Y","진행중회차","_self"); // 진행중회차
u6_2_2 = new Array("/golf/golf_2.php?ing=E","종료된회차","_self"); // 종료된회차

// 7070월드 //
u7 = new Array("/7070world/7070world_1.php","7070월드","_self"); // 7070월드

u7_1 = new Array("/7070world/7070world_1.php","7070월드 이용법","_self"); // 7070월드 이용법

// 라이브스코어 //
u8 = new Array("/livescore/livescore_1.php","라이브스코어","_self"); // 라이브스코어

u8_1 = new Array("/livescore/livescore_1.php","라이브스코어","_self"); // 라이브스코어

// 놀이마당 //
u9 = new Array("/data/data_1.php","놀이마당","_self"); // 놀이마당

u9_1 = new Array("/data/data_1.php","놀이마당","_self"); // 놀이마당

// Membership //
u10 = new Array("/member/login.php","로그인","_self"); // 로그인

u10_1 = new Array("/member/login.php","로그인","_self"); // 로그인
u10_2 = new Array("/member/idpw_find.php","아이디/패스워드찾기","_self"); // 아이디/패스워드찾기
u10_3 = new Array("/member/join_1.php","회원가입","_self"); // 회원가입
u10_3_0 = new Array("/member/namechk.php","주민번호인증","_self"); // 주민번호인증
u10_3_1 = new Array("/member/join_2.php","회원약관동의","_self"); // 회원약관동의
u10_3_2 = new Array("/member/join_3.php","회원정보입력","_self"); // 회원정보입력_개인회원
u10_3_2_1 = new Array("javascript:newOpen('/member/id_pop.php?m_id='+document.form1.id.value,'','390','200','0','0','0','1','0','CENTER','');","아이디중복확인","_self");	// 아이디중복확인
u10_3_2_2 = new Array("javascript:newOpen('/member/post_pop.php','','390','500','0','0','0','1','0','CENTER','');","우편번호찾기","_self");	// 우편번호찾기
u10_3_2_3 = new Array("javascript:newOpen('/member/id_pop.php?mode=store&m_id='+document.form1.id_store.value,'','390','200','0','0','0','1','0','CENTER','');","아이디중복확인","_self");	// 아이디중복확인

u10_3_3 = new Array("/member/join_4.php","가입완료","_self"); // 프로토
u10_3_3_0 = new Array("/member/join_ok.php","가입완료","_self"); // 프로토

u10_4 = new Array("/member/login.php?logout=Y","로그아웃","_self"); // 로그아웃

u100 = new Array("/member/information.php","Membership","_self"); // 개인정보취급방침

u100_1 = new Array("/member/information.php","개인정보취급방침","_self"); // 개인정보취급방침
u100_2 = new Array("/member/agreement.php","이용약관","_self"); // 이용약관


// 마이페이지 //
u12 = new Array("/member/mypage.php","마이페이지","_self"); // 마이페이지

u12_1 = new Array("/member/my_info.php","개인정보수정","_self"); // 개인정보수정

u12_2 = new Array("/member/price_info.php","결제관리","_self"); // 결제관리

u12_2_1 = new Array("/member/price_info.php","요금결제","_self"); // 요금결제
u12_2_1_1 = new Array("/member/price_info_step2.php","요금결제","_self"); // 요금결제

u12_2_2 = new Array("/member/price_info02.php","결제내역 ","_self"); // 결제내역 

u12_3 = new Array("/member/rate.php","수익률대회 ","_self"); // 수익률대회 

u12_4 = new Array("/member/sms_service.php","SMS 문자알림 서비스","_self"); // SMS 문자알림 서비스
u12_4_1 = new Array("/member/sms_service.php","SMS 결제","_self"); // SMS 결제
u12_4_1_1 = new Array("/member/sms_service_step2.php","SMS 결제","_self"); // SMS 결제

u12_4_2 = new Array("/member/sms_service02.php","서비스내역","_self"); // 서비스내역

u12_5 = new Array("/member/point_info.php","클로버관리","_self"); // 클로버관리
u12_5_1 = new Array("/member/point_info.php","클로버포인트란","_self"); // 클로버포인트란
u12_5_2 = new Array("/member/point_info02.php","클로버내역","_self"); // 클로버내역

u12_6 = new Array("/member/qna_info.php","Q&A관리","_self"); // Q&A관리

u12_7 = new Array("/member/mem_out.php","회원탈퇴","_self"); // 회원탈퇴




//메인로그인버튼
u1000 = new Array("","로그인","_self"); // 메인로그인



// sitemap //
u11 = new Array("/sitemap/sitemap.php","사이트맵","_self"); // 사이트맵
u11_1 = new Array("/sitemap/sitemap.php","사이트맵","_self"); // 사이트맵



u20_1_1 = new Array("/Lib/toto_main.php","토토메인","_self"); // 경기분석
u20_1_3 = new Array("/Inc/team_vs.php","전적보기","_self"); // 전적보기
u20_1_4 = new Array("/Inc/team_info.php","팀명","_self"); // 팀명

u21_1_1 = new Array("/Lib/proto_main.php","프로토메인","_self"); // 경기분석


// 분석위원회 //

//프로토//
u13 = new Array("/analysis/analysis.php","분석위원","_self"); // 분석위원

u13_1_1 = new Array("/analysis/proto_1_1.php","승부식","_self"); // 승부식
u13_1_1_1= new Array("/analysis/proto_1_1_1.php","조합예상","_self"); // 조합예상
u13_1_1_2= new Array("/analysis/proto_1_1_2.php","조합예상","_self"); // 조합예상2
u13_1_1_3 = new Array("/analysis/proto_1_1_3.php","게임예상","_self"); // 조합예상3
u13_1_1_4 = new Array("/analysis/proto_1_1_4.php","게임예상","_self"); // 조합예상3
u13_1_1_5 = new Array("/analysis/proto_1_1_5.php","게임예상","_self"); // 조합예상3
u13_1_2 = new Array("/analysis/proto_1_2.php","기록식","_self"); // 기록식
u13_1_2_1 = new Array("/analysis/proto_1_2_1.php","기록식","_self"); // 승부식
u13_1_2_2 = new Array("/analysis/proto_1_2_2.php","기록식","_self"); // 승부식



//축구토토//
u13_2_1 = new Array("/analysis/soccer_1_1.php","승무패","_self"); // 승무패
u13_2_1_1= new Array("/analysis/soccer_1_1_1.php","조합예상","_self"); // 조합예상
u13_2_2 = new Array("/analysis/soccer_1_2.php","스페셜","_self"); // 스페셜
u13_2_2_1= new Array("/analysis/soccer_1_2_1.php","조합예상","_self"); // 조합예상
u13_2_3 = new Array("/analysis/soccer_1_3.php","매치","_self"); // 매치
u13_2_3_1= new Array("/analysis/soccer_1_3_1.php","조합예상","_self"); // 조합예상


//야구토토//
u13_3_1 = new Array("/analysis/baseball_1_1.php","승1패","_self"); // 승1패
u13_3_1_1 = new Array("/analysis/baseball_1_1_1.php","조합예상","_self"); // 조합예상
u13_3_2 = new Array("/analysis/baseball_1_2.php","스페셜","_self"); // 스페셜
u13_3_2_1 = new Array("/analysis/baseball_1_2_1.php","조합예상","_self"); // 조합예상
u13_3_3 = new Array("/analysis/baseball_1_3.php","매치","_self"); // 매치
u13_3_3_1 = new Array("/analysis/baseball_1_3_1.php","조합예상","_self"); // 조합예상
u13_3_4 = new Array("/analysis/baseball_1_4.php","랭킹","_self"); // 랭킹
u13_3_4_1 = new Array("/analysis/baseball_1_4_1.php","조합예상","_self"); // 조합예상

//농구토토//
u13_4_1 = new Array("/analysis/basketball_1_1.php","승5패","_self"); // 승5패
u13_4_1_1 = new Array("/analysis/basketball_1_1_1.php","조합예상","_self"); // 조합예상
u13_4_2 = new Array("/analysis/basketball_1_2.php","스페셜","_self"); // 스페셜
u13_4_2_1 = new Array("/analysis/basketball_1_2_1.php","조합예상","_self"); // 조합예상
u13_4_3 = new Array("/analysis/basketball_1_3.php","매치","_self"); // 매치
u13_4_3_1 = new Array("/analysis/basketball_1_3_1.php","조합예상","_self"); // 조합예상
u13_4_4 = new Array("/analysis/basketball_1_4.php","W매치","_self"); // 랭킹
u13_4_4_1 = new Array("/analysis/basketball_1_4_1.php","조합예상","_self"); // 조합예상

//배구토토//
u13_5_1 = new Array("/analysis/volleyball_1_1.php","스페셜","_self"); // 스페셜
u13_5_1_1 = new Array("/analysis/volleyball_1_1_1.php","조합예상","_self"); // 조합예상
u13_5_2 = new Array("/analysis/volleyball_1_2.php","매치","_self"); // 매치
u13_5_2_1 = new Array("/analysis/volleyball_1_2_1.php","조합예상","_self"); // 조합예상

//골프토토//
u13_6_1 = new Array("/analysis/golf_1_1.php","승무패","_self"); // 승무패
u13_6_1_1 = new Array("/analysis/golf_1_1_1.php","조합예상","_self"); // 조합예상
u13_6_2 = new Array("/analysis/golf_1_2.php","스패셜","_self"); // 스페셜
u13_6_2_1 = new Array("/analysis/golf_1_2_1.php","조합예상","_self"); // 조합예상

u14_1_1 = new Array("/analysis/game_cmt.php","스페셜","_self"); // 게임 경기분석


// 고객센터 //
u15 = new Array("/customer/bbs_list.php","고객센터","_self"); // 고객센터
u15_1 = new Array("/customer/bbs_list.php","공지사항","_self"); // 공지사항
u15_1_1 = new Array("/customer/bbs_view.php","공지사항","_self"); // 공지사항

//u15_2 = new Array("/customer/use.php","클로버이용안내","_self"); // 클로버이용안내

u15_2 = new Array("/customer/faq_list.php","FAQ","_self"); // FAQ
u15_2_1 = new Array("/customer/faq_view.php","FAQ","_self"); // FAQ

u15_3 = new Array("/customer/qna_list.php","Q&A","_self"); // Q&A
u15_3_1 = new Array("/customer/qna_view.php","Q&A","_self"); // Q&A
u15_3_2 = new Array("/customer/qna_write.php","Q&A","_self"); // Q&A

u15_4 = new Array("/customer/event_list.php","이벤트","_self"); // 이벤트
u15_4_1 = new Array("/customer/event_view.php","이벤트","_self"); // 이벤트

//u15_5 = new Array("/customer/free_list.php","정보센터","_self"); // 정보센터
//u15_5_1 = new Array("/customer/free_view.php","정보센터","_self"); // 정보센터
//u15_5_2 = new Array("/customer/free_write.php","정보센터","_self"); // 정보센터

u15_5 = new Array("/customer/survey_list.php","설문조사","_self"); // 설문조사

// Information //
u16 = new Array("/info/issue_list.php","Hot Issue","_self"); // Hot Issue
u16_1 = new Array("/info/issue_list.php","Hot Issue","_self"); // Hot Issue
u16_2 = new Array("/info/news_list.php","News","_self"); // News
u16_3 = new Array("/info/ranking_1.php","리그별순위","_self"); // 리그별순위
u16_3_1 = new Array("/info/ranking_1.php","축구","_self"); // 리그별순위 축구
u16_3_2 = new Array("/info/ranking_2.php","축구","_self"); // 리그별순위 야구
u16_3_3 = new Array("/info/ranking_3.php","축구","_self"); // 리그별순위 농구

u16_4 = new Array("/info/data_list.php","자료실","_self"); // 자료실

// 놀이마당 //
u17 = new Array("/play/play.php","놀이마당","_self"); // 놀이마당
//u17 = new Array("/play/game_list.php","놀이마당","_self"); // 놀이마당
u17_1 = new Array("/play/game_list.php","게임","_self"); // 게임
u17_1_1 = new Array("/play/play.php","게임","_self"); // 게임
u17_1_2 = new Array("/play/play_1.php","게임","_self"); // 운세
u17_1_3 = new Array("/play/play_2.php","게임","_self"); // 대출
u17_1_4 = new Array("/play/play_3.php","게임","_self"); // 꽃배달
u17_1_5 = new Array("/play/play_4.php","게임","_self"); // 채팅

u17_2 = new Array("/play/free_list.php","자유게시판","_self"); // 자유게시판
u17_2_1 = new Array("/play/free_view.php","자유게시판","_self"); // 자유게시판
u17_2_2 = new Array("/play/free_write.php","자유게시판","_self"); // 자유게시판

u17_3 = new Array("/play/event_list.php","이벤트","_self"); // 이벤트
u17_3_1 = new Array("/play/event_view.php","이벤트","_self"); // 이벤트

u17_4 = new Array("/play/contest_list.php","수익률대회","_self"); // 수익률대회
u17_4_1 = new Array("/play/contest_write.php","수익률대회","_self"); // 수익률대회-참여등록페이지
u17_4_2 = new Array("/play/contest_view1.php","수익률대회","_self"); // 수익률대회-상세보기
u17_4_3 = new Array("/play/contest_view2.php","수익률대회","_self"); // 수익률대회-상세보기


u17_5 = new Array("/play/survey_list.php","설문조사","_self"); // 설문조사


// 7070World 소개 //
u18 = new Array("/company/com_1.php","7070World 소개","_self"); // 7070World 소개
u18_1 = new Array("/company/com_1.php","회사소개","_self"); // 회사소개
u18_2 = new Array("/company/com_2.php","대표이사 인사말","_self"); // 대표이사 인사말
u18_3 = new Array("/company/com_3.php","서비스소개","_self"); // 서비스소개
u18_4 = new Array("/company/com_4.php","예측위원소개","_self"); // 예측위원소개
u18_5 = new Array("/company/com_5.php","찾아오시는 길","_self"); // 찾아오시는 길

// 수익률대회 //
u19 = new Array("/rate/rate_1.php","수익률대회","_self"); // 수익률대회
u19_1 = new Array("/rate/rate_1.php","수익률대회","_self"); // 수익률대회
u19_1_1 = new Array("/rate/rate_write.php","수익률대회","_self"); // 수익률대회-참여등록페이지
u19_1_2 = new Array("/rate/rate_view1.php","수익률대회","_self"); // 수익률대회-상세보기
u19_1_3 = new Array("/rate/rate_view2.php","수익률대회","_self"); // 수익률대회-상세보기

u19_2 = new Array("/rate/rate_2.php","설문조사","_self"); // 설문조사


// 정보센터 //
u22 = new Array("/data/league_1_1_1.php","정보센터","_self"); // 리그및대회별순위


u22_1 = new Array("/data/league_1_1_1.php","리그및대회별순위","_self"); // 리그및대회별순위
u22_1_1 = new Array("/data/league_1_1_1.php","축구","_self"); // 축구
u22_1_2 = new Array("/data/league_3_1_1.php","야구","_self"); // 야구
u22_1_3 = new Array("/data/league_4_1_1.php","농구","_self"); // 농구


u22_2 = new Array("/data/data_2.php","배팅긴급속보","_self"); // 배팅긴급속보

u22_3 = new Array("/data/data_list.php","자료공유실","_self"); // 자료공유실

u22_4 = new Array("/data/data_3.php","선수정보","_self"); // 선수정보

u22_5 = new Array("/data/data_6.php","해외배당","_self"); // 해외배당

u22_6 = new Array("/data/data_10.php","회차별출력자료실","_self"); // 회차별출력자료실


// 토돌이 스마트폰 //
u23 = new Array("/company/smart.php","스마트폰 어플","_self"); // 스마트폰 어플
u23_1 = new Array("/company/smart.php","스마트폰 어플","_self"); // 스마트폰 어플


<!-- 정보센터 중 삭제된 메뉴들 링크 입니다 -->

//u20_9_1 = new Array("javascript:newOpen('/data/print_1.php','','390','500','0','0','0','1','0','CENTER','');","우편번호찾기","_self"); // 게임출력데이터

/* u20_7 = new Array("/data/data_list.php","자료공유실","_self"); // 자료공유실

u20_8 = new Array("/data/data_3.php","부상자 및 출전정지명단","_self"); // 부상자및출전정지명단


u20_9 = new Array("/data/data_6.php","해외배당","_self"); // 해외배당

u20_10 = new Array("/data/data_4.php","7070SPS 예측 시스템","_self"); // 7070SPS 예측 시스템
u20_10_1 = new Array("javascript:newOpen('/data/data_4_pop.php','','730','620','0','0','0','1','0','CENTER','');","우편번호찾기","_self"); // 7070SPS 예측 시스템

u20_11 = new Array("/data/free_list.php","자유게시판","_self"); // 자유게시판


u20_12 = new Array("/data/data_5.php","7070 조합기사용법","_self"); // 7070 조합기 사용법*/

//u20_8 = new Array("/data/data_7.php","게임리뷰","_self"); // 게임리뷰

//u20_8 = new Array("/data/data_8.php","지역별특파원정보","_self"); // 지역별특파원정보

//u20_12 = new Array("/data/sps.php","7070SPS 예측 시스템","_self"); // 7070SPS 예측 시스템

//u20_11 = new Array("/data/data_11.php","2010남아공월드컵특집","_self"); // 2010남아공월드컵특집

<!-- 정보센터 중 삭제된 메뉴들 링크 입니다 -->


// 메인배너링크 //
u111 = new Array("","sms신청","_self"); // sms신청
u222 = new Array("javascript:newOpen('/data/schedule.php','','730','650','0','0','0','1','0','CENTER','');","동영상편성표 Q&A","_self"); // 동영상편성표

// 이벤트 힌트보기 //
u7070 = new Array("javascript:alert('7070은 토토&TOTO의 이미지를 숫자화 한 것 입니다.')","어린이안전교육관","_self");





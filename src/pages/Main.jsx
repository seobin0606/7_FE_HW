import React from "react";
import { useNavigate } from "react-router-dom";
import * as M from "../styles/styledMain";

const Main = () => {
  const navigate = useNavigate();

  return (
    <M.Container>

      {/* 상단 상태바 */}
      <M.StatusBar>

        <M.Time>
          9:41
        </M.Time>

        <M.StatusIcons>

          <img
            src={`${process.env.PUBLIC_URL}/images/Wifi.svg`}
            alt="wifi"
          />

          <img
            src={`${process.env.PUBLIC_URL}/images/Cellular.svg`}
            alt="cellular"
          />

          <img
            src={`${process.env.PUBLIC_URL}/images/Battery.svg`}
            alt="battery"
          />

        </M.StatusIcons>

      </M.StatusBar>

      {/* 뒤로가기 버튼 */}
      <M.BackButton>

        <img
          src={`${process.env.PUBLIC_URL}/images/back.svg`}
          alt="back"
        />

      </M.BackButton>

      {/* 로그인 제목 */}
      <M.Title>
        로그인
      </M.Title>

      {/* 이메일 입력 */}
      <M.Input
        type="text"
        placeholder="이메일을 입력해주세요"
      />

      {/* 비밀번호 입력 */}
      <M.Input
        type="password"
        placeholder="비밀번호를 입력해주세요"
      />

      {/* 로그인 버튼 */}
      <M.LoginButton>
        로그인
      </M.LoginButton>

      {/* 하단 메뉴 */}
      <M.MenuWrap>

        <div>아이디 찾기</div>

        <div>|</div>

        <div>비밀번호 찾기</div>

        <div>|</div>

        <div onClick={() => navigate("/read")}>
          회원가입
        </div>

      </M.MenuWrap>

      {/* 간편 로그인 */}
      <M.DividerWrap>

        <M.Line />

        <div>간편 로그인</div>

        <M.Line />

      </M.DividerWrap>

      {/* 카카오 로그인 */}
      <M.KakaoButton>

        <img
          src={`${process.env.PUBLIC_URL}/images/kakaotalk_logo.svg`}
          alt="kakao"
        />

        <div>카카오로 로그인</div>

      </M.KakaoButton>

      {/* 네이버 로그인 */}
      <M.NaverButton>

        <img
          src={`${process.env.PUBLIC_URL}/images/naver_logo.svg`}
          alt="naver"
        />

        <div>네이버로 로그인</div>

      </M.NaverButton>

      {/* 전화번호 로그인 */}
      <M.PhoneButton>
        전화번호로 로그인
      </M.PhoneButton>

    </M.Container>
  );
};

export default Main;
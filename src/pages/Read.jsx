import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as R from "../styles/styledRead";

const Read = () => {
  const navigate = useNavigate();

  const [memberType, setMemberType] = useState("");
  const [alarmAgree, setAlarmAgree] = useState("");

  const [terms, setTerms] = useState({
    all: false,
    service: false,
    privacy: false,
    location: false,
  });

  const handleAllAgree = () => {
    const newValue = !terms.all;

    setTerms({
      all: newValue,
      service: newValue,
      privacy: newValue,
      location: newValue,
    });
  };

  const handleSingleAgree = (name) => {
    const updated = {
      ...terms,
      [name]: !terms[name],
    };

    updated.all =
      updated.service &&
      updated.privacy &&
      updated.location;

    setTerms(updated);
  };

  return (
    <R.Container>

      {/* 상태바 */}
      <R.StatusBar>

        <R.Time>
          9:41
        </R.Time>

        <R.StatusIcons>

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

        </R.StatusIcons>

      </R.StatusBar>

      {/* 뒤로가기 */}
      <R.BackButton onClick={() => navigate(-1)}>

        <img
          src={`${process.env.PUBLIC_URL}/images/back.svg`}
          alt="back"
        />

      </R.BackButton>

      {/* 제목 */}
      <R.Title>
        회원가입
      </R.Title>

      {/* 이메일 */}
      <R.Label>
        이메일
      </R.Label>

      <R.Input
        type="text"
        placeholder="이메일을 입력해 주세요"
      />

      {/* 비밀번호 */}
      <R.Label>
        비밀번호
      </R.Label>

      <R.Input
        type="password"
        placeholder="8 ~ 20자 영문 대,소문자, 숫자, 특수문자 조합"
      />

      {/* 비밀번호 확인 */}
      <R.Label>
        비밀번호 확인
      </R.Label>

      <R.Input
        type="password"
        placeholder="8 ~ 20자 영문 대,소문자, 숫자, 특수문자 조합"
      />

      {/* 이름 */}
      <R.Label>
        이름
      </R.Label>

      <R.Input
        type="text"
        placeholder="이름을 입력해주세요"
      />

      {/* 회원 선택 */}
      <R.SectionTitle>
        회원 선택
      </R.SectionTitle>

      <R.RadioWrap>

        <R.RadioLabel>

          <input
            type="radio"
            name="member"
            value="일반"
            checked={memberType === "일반"}
            onChange={(e) => setMemberType(e.target.value)}
          />

          <R.Circle checked={memberType === "일반"}>
            ✓
          </R.Circle>

          일반

        </R.RadioLabel>

        <R.RadioLabel>

          <input
            type="radio"
            name="member"
            value="환자"
            checked={memberType === "환자"}
            onChange={(e) => setMemberType(e.target.value)}
          />

          <R.Circle checked={memberType === "환자"}>
            ✓
          </R.Circle>

          환자

        </R.RadioLabel>

        <R.RadioLabel>

          <input
            type="radio"
            name="member"
            value="선택하지 않음"
            checked={memberType === "선택하지 않음"}
            onChange={(e) => setMemberType(e.target.value)}
          />

          <R.Circle checked={memberType === "선택하지 않음"}>
            ✓
          </R.Circle>

          선택하지 않음

        </R.RadioLabel>

      </R.RadioWrap>

      {/* 알람 받기 */}
      <R.SectionTitle>
        알람 받기(선택)
      </R.SectionTitle>

      <R.RadioWrap>

        <R.RadioLabel>

          <input
            type="radio"
            name="alarm"
            value="동의"
            checked={alarmAgree === "동의"}
            onChange={(e) => setAlarmAgree(e.target.value)}
          />

          <R.Circle checked={alarmAgree === "동의"}>
            ✓
          </R.Circle>

          동의

        </R.RadioLabel>

        <R.RadioLabel>

          <input
            type="radio"
            name="alarm"
            value="미동의"
            checked={alarmAgree === "미동의"}
            onChange={(e) => setAlarmAgree(e.target.value)}
          />

          <R.Circle checked={alarmAgree === "미동의"}>
            ✓
          </R.Circle>

          미동의

        </R.RadioLabel>

      </R.RadioWrap>

      <R.SmallText>
        동의하시면 카드뉴스 알림이 전송됩니다.
      </R.SmallText>

      {/* 약관 동의 */}
      <R.SectionTitle>
        약관 동의
      </R.SectionTitle>

      <R.CheckboxWrap>

        <R.CheckboxLabel>

          <R.CheckLeft>

            <input
              type="checkbox"
              checked={terms.all}
              onChange={handleAllAgree}
            />

            <R.Circle checked={terms.all}>
              ✓
            </R.Circle>

            전체 동의합니다

          </R.CheckLeft>

        </R.CheckboxLabel>

        <R.AgreeLine />

        <R.CheckboxLabel>

          <R.CheckLeft>

            <input
              type="checkbox"
              checked={terms.service}
              onChange={() => handleSingleAgree("service")}
            />

            <R.Circle checked={terms.service}>
              ✓
            </R.Circle>

            이용약관에 동의합니다 (필수)

          </R.CheckLeft>

          <R.MoreText>
            내용보기
          </R.MoreText>

        </R.CheckboxLabel>

        <R.CheckboxLabel>

          <R.CheckLeft>

            <input
              type="checkbox"
              checked={terms.privacy}
              onChange={() => handleSingleAgree("privacy")}
            />

            <R.Circle checked={terms.privacy}>
              ✓
            </R.Circle>

            개인정보 수집 및 이용에 동의합니다 (필수)

          </R.CheckLeft>

          <R.MoreText>
            내용보기
          </R.MoreText>

        </R.CheckboxLabel>

        <R.CheckboxLabel>

          <R.CheckLeft>

            <input
              type="checkbox"
              checked={terms.location}
              onChange={() => handleSingleAgree("location")}
            />

            <R.Circle checked={terms.location}>
              ✓
            </R.Circle>

            위치정보 수집에 동의합니다 (선택)

          </R.CheckLeft>

        </R.CheckboxLabel>

      </R.CheckboxWrap>

      <R.SignUpButton>
        회원가입하기
      </R.SignUpButton>

    </R.Container>
  );
};

export default Read;
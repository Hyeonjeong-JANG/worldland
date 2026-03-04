# SUMTEO Hackathon Deployment TODO

- [ ] **네트워크 설정 변경 (Providers.tsx)**:
      현재 로컬 테스트(Anvil)로 설정되어 있는 `WORLDLAND_RPC_URL`과 `CHAIN_ID`를 실제 테스트넷이나 메인넷 정보로 교체합니다.
  - Testnet RPC: `https://gwangju.worldland.foundation` (Chain ID: 10395)
  - Mainnet RPC: `https://103.rpc.thirdweb.com` (Chain ID: 103)

- [ ] **스마트 컨트랙트 배포 (WorldLand)**:
      `.env` 파일에 코인이 있는 지갑의 개인키(`PRIVATE_KEY`)를 입력하고, 테스트넷(gwangju)이나 메인넷으로 컨트랙트를 실제 배포합니다.

  ```bash
  source .env
  forge create --rpc-url https://gwangju.worldland.foundation \
    --private-key $PRIVATE_KEY \
    contracts/SumteoTree.sol:SumteoTree
  ```

- [ ] **컨트랙트 주소 업데이트 (demo/page.tsx, demo-en/page.tsx)**:
      배포가 완료된 후 터미널에 출력된 `Deployed to` 블록체인 상 주소를 복사하여 프론트엔드 코드 내부의 `CONTRACT_ADDRESS` 환경변수에 붙여넣습니다.

- [ ] **메타데이터 서버 연동 (선택)**:
      실제 나무 이미지와 NFT 시각 데이터를 제공할 수 있도록 IPFS 등 메타데이터 URL을 준비하여 `mintTree` 함수 호출 시 넘겨줍니다.

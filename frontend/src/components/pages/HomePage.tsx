import React from 'react'
import WelcomeBanner from './WelcomeBanner'
import AtTopList from './AtTopList'
import GiftServices from './GiftServices'
import MoreThings from './MoreThings'
import WeLookTogether from './WeLookTogether'
import LookGoodToGether from './LookGoodToGether'

const HomePages = () => {
  return (
    <div>
      <WelcomeBanner />
      <AtTopList />
      <GiftServices />
      <MoreThings />
      <div className="mt-10" />
      <WeLookTogether />
      <LookGoodToGether />
      <div className="mt-10" />
    </div>
  )
}

export default HomePages

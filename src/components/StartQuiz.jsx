import React, { Component } from 'react'
import style from "../styles/components/StartComponents.scss"

export default class StartQuiz extends Component {
  render() {
    return (
      <div className={style.wrapper}>
        <h1>{this.props.name}</h1>
        <p>{this.props.description}</p>
        <button 
        onClick={()=>this.props.StartQuiz()}
        className={"btn primary-m2" + style.button}> start
        </button>
      </div>
    )
  }
}

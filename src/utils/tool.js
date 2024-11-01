import axios from 'axios'

export function addFeature(params) {
  axios.post('http://198.28.51.200:6003/addFeature', params)
}

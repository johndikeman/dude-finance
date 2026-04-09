import fs from "fs";
import path from "path";

export class StrategyGenerator {
  constructor(strategiesDir) {
    this.strategiesDir = strategiesDir;
  }

  generateStrategy(name, params = {}) {
    const template = `
from freqtrade.strategy import IStrategy
from pandas import DataFrame
import talib.abstract as ta
import freqtrade.vendor.qtpylib.indicators as qtpylib

class ${name}(IStrategy):
    INTERFACE_VERSION = 3
    
    # Strategy parameters
    buy_rsi = ${params.buy_rsi || 30}
    sell_rsi = ${params.sell_rsi || 70}
    
    # ROI table:
    minimal_roi = {
        "0": 0.05
    }

    # Stoploss:
    stoploss = -0.10

    # Trailing stoploss
    trailing_stop = False

    # Timeframe
    timeframe = '15m'

    # Run "populate_indicators()" only for new candle.
    process_only_new_candles = True

    # These values can be overridden in the config
    use_exit_signal = True
    exit_profit_only = False
    ignore_roi_if_entry_signal = False

    def populate_indicators(self, dataframe: DataFrame, metadata: dict) -> DataFrame:
        dataframe['rsi'] = ta.RSI(dataframe)
        return dataframe

    def populate_entry_trend(self, dataframe: DataFrame, metadata: dict) -> DataFrame:
        dataframe.loc[
            (
                (dataframe['rsi'] < self.buy_rsi)
            ),
            'enter_long'] = 1
        return dataframe

    def populate_exit_trend(self, dataframe: DataFrame, metadata: dict) -> DataFrame:
        dataframe.loc[
            (
                (dataframe['rsi'] > self.sell_rsi)
            ),
            'exit_long'] = 1
        return dataframe
`;
    const filePath = path.join(this.strategiesDir, `${name}.py`);
    fs.writeFileSync(filePath, template.trim());
    return filePath;
  }
}
